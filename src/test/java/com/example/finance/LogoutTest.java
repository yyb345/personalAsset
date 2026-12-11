package com.example.finance;

import jakarta.servlet.http.Cookie;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Import;
import org.springframework.mock.web.MockHttpSession;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextImpl;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.test.web.servlet.MockMvc;

import java.time.Instant;
import java.util.Collections;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(controllers = UserController.class, properties = {
    "spring.config.import=",
    "spring.security.oauth2.client.registration.google.client-id=test-client",
    "spring.security.oauth2.client.registration.google.client-secret=test-secret"
})
@Import(SecurityConfig.class)
class LogoutTest {
    @Autowired
    private MockMvc mvc;

    @MockBean
    private UserRepository userRepository;

    @MockBean
    private GuestVisitorRepository guestVisitorRepository;

    @MockBean
    private CustomOAuth2UserService customOAuth2UserService;

    @Test
    void logoutInvalidatesSessionAndReturnsJsonWithoutRedirect() throws Exception {
        MockHttpSession session = new MockHttpSession();
        session.setAttribute("userId", 1L);
        session.setAttribute(HttpSessionSecurityContextRepository.SPRING_SECURITY_CONTEXT_KEY,
            new SecurityContextImpl(new UsernamePasswordAuthenticationToken(
                "test-user", null, Collections.emptyList())));

        mvc.perform(post("/api/auth/logout").session(session))
            .andExpect(status().isOk())
            .andExpect(content().contentTypeCompatibleWith("application/json"))
            .andExpect(jsonPath("$.message").value("登出成功"))
            .andExpect(header().doesNotExist("Location"));

        assertTrue(session.isInvalid());
    }

    @Test
    void anonymousLogoutAlsoSucceeds() throws Exception {
        mvc.perform(post("/api/auth/logout"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.message").value("登出成功"));
    }

    @Test
    void remembersGuestAndKeepsTheirOriginalIpAndCreationTime() throws Exception {
        Instant beforeVisit = Instant.now();
        String setCookie = mvc.perform(get("/api/auth/check").header("X-XLearning-Visitor", "1").secure(true).with(request -> {
                request.setRemoteAddr("203.0.113.7");
                return request;
            }))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.authenticated").value(false))
            .andReturn().getResponse().getHeader("Set-Cookie");

        ArgumentCaptor<GuestVisitor> saved = ArgumentCaptor.forClass(GuestVisitor.class);
        verify(guestVisitorRepository).save(saved.capture());
        GuestVisitor visitor = saved.getValue();
        String userId = visitor.getUserId();
        assertTrue(userId.matches("pt[0-9a-f-]{36}"));
        assertEquals("203.0.113.7", visitor.getIpAddress());
        assertTrue(!visitor.getCreatedAt().isBefore(beforeVisit));
        assertTrue(setCookie.startsWith("xlearning_guest=" + userId + ";"));
        assertTrue(setCookie.contains("HttpOnly"));
        assertTrue(setCookie.contains("Secure"));

        when(guestVisitorRepository.existsById(userId)).thenReturn(true);
        mvc.perform(get("/api/auth/check").header("X-XLearning-Visitor", "1").cookie(new Cookie("xlearning_guest", userId)).with(request -> {
                request.setRemoteAddr("203.0.113.8");
                return request;
            }))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.userId").value(userId))
            .andExpect(header().doesNotExist("Set-Cookie"));
        verify(guestVisitorRepository, times(1)).save(any(GuestVisitor.class));
    }

    @Test
    void signedInUserDoesNotCreateGuestRecord() throws Exception {
        User user = new User();
        user.setUsername("test-user");
        when(userRepository.findByUsername("test-user")).thenReturn(Optional.of(user));
        MockHttpSession session = new MockHttpSession();
        session.setAttribute(HttpSessionSecurityContextRepository.SPRING_SECURITY_CONTEXT_KEY,
            new SecurityContextImpl(new UsernamePasswordAuthenticationToken(
                "test-user", null, Collections.emptyList())));

        mvc.perform(get("/api/auth/check").header("X-XLearning-Visitor", "1").session(session))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.authenticated").value(true))
            .andExpect(header().doesNotExist("Set-Cookie"));
        verifyNoInteractions(guestVisitorRepository);
    }
    @Test
    void directScansDoNotCreateGuestRecords() throws Exception {
        mvc.perform(get("/").accept("text/html"))
            .andExpect(header().doesNotExist("Set-Cookie"));
        mvc.perform(get("/sslvpn/login.html").accept("text/html"))
            .andExpect(status().isNotFound())
            .andExpect(header().doesNotExist("Set-Cookie"));
        mvc.perform(get("/api/auth/check").accept("application/json"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.userId").doesNotExist())
            .andExpect(header().doesNotExist("Set-Cookie"));
        verifyNoInteractions(guestVisitorRepository);
    }
}
