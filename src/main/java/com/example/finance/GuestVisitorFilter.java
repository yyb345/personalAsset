package com.example.finance;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.dao.DataAccessException;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.filter.OncePerRequestFilter;
import org.springframework.web.util.WebUtils;

import java.io.IOException;
import java.time.Duration;
import java.time.Instant;
import java.util.UUID;
import java.util.regex.Pattern;

final class GuestVisitorFilter extends OncePerRequestFilter {
    static final String GUEST_USER_ID = GuestVisitorFilter.class.getName() + ".userId";
    private static final Logger log = LoggerFactory.getLogger(GuestVisitorFilter.class);
    private static final String COOKIE_NAME = "xlearning_guest";
    private static final Pattern GUEST_ID = Pattern.compile(
        "pt[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}");

    private final GuestVisitorRepository repository;

    GuestVisitorFilter(GuestVisitorRepository repository) {
        this.repository = repository;
    }

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        if (!"GET".equals(request.getMethod())) {
            return true;
        }
        String path = request.getRequestURI().substring(request.getContextPath().length());
        if ("/api/auth/check".equals(path)) {
            return false;
        }
        String accept = request.getHeader(HttpHeaders.ACCEPT);
        return path.startsWith("/api/") || accept == null || !accept.contains("text/html");
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
        throws ServletException, IOException {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        HttpSession session = request.getSession(false);
        boolean authenticated = authentication != null && authentication.isAuthenticated()
            && !(authentication instanceof AnonymousAuthenticationToken);
        if (!authenticated && (session == null || session.getAttribute("userId") == null)) {
            try {
                identifyGuest(request, response);
            } catch (DataAccessException exception) {
                log.warn("Could not persist guest visitor", exception);
            }
        }
        chain.doFilter(request, response);
    }

    private void identifyGuest(HttpServletRequest request, HttpServletResponse response) {
        Cookie cookie = WebUtils.getCookie(request, COOKIE_NAME);
        String userId = cookie == null ? "" : cookie.getValue();
        if (!GUEST_ID.matcher(userId).matches() || !repository.existsById(userId)) {
            userId = "pt" + UUID.randomUUID();
            repository.save(new GuestVisitor(userId, request.getRemoteAddr(), Instant.now()));
            response.addHeader(HttpHeaders.SET_COOKIE, ResponseCookie.from(COOKIE_NAME, userId)
                .httpOnly(true)
                .secure(request.isSecure())
                .sameSite("Lax")
                .path("/")
                .maxAge(Duration.ofDays(365))
                .build().toString());
        }
        request.setAttribute(GUEST_USER_ID, userId);
    }
}
