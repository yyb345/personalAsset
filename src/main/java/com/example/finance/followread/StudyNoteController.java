package com.example.finance.followread;

import com.example.finance.User;
import com.example.finance.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/study-notes")
@CrossOrigin(origins = "*")
public class StudyNoteController {
    private final StudyNoteService studyNoteService;
    private final UserRepository userRepository;

    public StudyNoteController(StudyNoteService studyNoteService, UserRepository userRepository) {
        this.studyNoteService = studyNoteService;
        this.userRepository = userRepository;
    }

    @PostMapping
    public ResponseEntity<?> createNote(@RequestBody Map<String, String> request, Authentication authentication) {
        Long userId = requireUserId(authentication);
        String videoId = request.get("videoId");
        if (videoId == null || videoId.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("error", "videoId is required"));
        }

        StudyNote note = studyNoteService.create(videoId, userId, request.get("title"),
            request.get("contentJson"), request.get("contentHtml"));
        return ResponseEntity.ok(Map.of("success", true, "note", note));
    }

    @PutMapping("/{id}")
    public Map<String, Object> updateNote(@PathVariable Long id, @RequestBody Map<String, String> request,
                                          Authentication authentication) {
        StudyNote note = studyNoteService.update(id, requireUserId(authentication), request.get("title"),
            request.get("contentJson"), request.get("contentHtml"));
        return Map.of("success", true, "note", note);
    }

    @GetMapping("/{id}")
    public Map<String, StudyNote> getNote(@PathVariable Long id, Authentication authentication) {
        return Map.of("note", studyNoteService.getById(id, requireUserId(authentication)));
    }

    @GetMapping("/video/{videoId}")
    public Map<String, List<StudyNote>> getNotesByVideo(@PathVariable String videoId, Authentication authentication) {
        return Map.of("notes", getUserId(authentication)
            .map(userId -> studyNoteService.getByVideoAndUser(videoId, userId))
            .orElseGet(List::of));
    }

    @GetMapping("/my")
    public Map<String, List<StudyNote>> getMyNotes(Authentication authentication) {
        return Map.of("notes", getUserId(authentication)
            .map(studyNoteService::getByUser)
            .orElseGet(List::of));
    }

    @DeleteMapping("/{id}")
    public Map<String, Object> deleteNote(@PathVariable Long id, Authentication authentication) {
        studyNoteService.delete(id, requireUserId(authentication));
        return Map.of("success", true, "message", "Note deleted successfully");
    }

    private Long requireUserId(Authentication authentication) {
        return getUserId(authentication)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Sign in to use notes"));
    }

    private Optional<Long> getUserId(Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()
            || authentication instanceof AnonymousAuthenticationToken) {
            return Optional.empty();
        }
        if (authentication.getPrincipal() instanceof OAuth2User oauthUser) {
            String email = oauthUser.getAttribute("email");
            if (email != null) {
                Optional<Long> userId = userRepository.findByEmail(email).map(User::getId);
                if (userId.isPresent()) {
                    return userId;
                }
            }
        }
        return userRepository.findByUsername(authentication.getName()).map(User::getId);
    }
}
