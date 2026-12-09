package com.example.finance.followread;

import com.example.finance.User;
import com.example.finance.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.MediaType;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.oauth2.client.authentication.OAuth2AuthenticationToken;
import org.springframework.security.oauth2.core.user.DefaultOAuth2User;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.util.List;
import java.util.Map;
import java.util.Optional;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

class StudyNoteAccessTest {
    private final UserRepository users = mock(UserRepository.class);
    private final StudyNoteRepository notes = mock(StudyNoteRepository.class);
    private MockMvc mvc;

    @BeforeEach
    void setUp() {
        StudyNoteService service = new StudyNoteService(notes);
        mvc = MockMvcBuilders.standaloneSetup(new StudyNoteController(service, users)).build();
    }

    @Test
    void guestsCannotReadOrChangePrivateNotes() throws Exception {
        mvc.perform(post("/api/study-notes").contentType(MediaType.APPLICATION_JSON)
                .content("{\"videoId\":\"sample\"}"))
            .andExpect(status().isUnauthorized());
        mvc.perform(put("/api/study-notes/1").contentType(MediaType.APPLICATION_JSON).content("{}"))
            .andExpect(status().isUnauthorized());
        mvc.perform(delete("/api/study-notes/1")).andExpect(status().isUnauthorized());
        mvc.perform(get("/api/study-notes/1")).andExpect(status().isUnauthorized());
        mvc.perform(get("/api/study-notes/video/sample"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.notes").isEmpty());
        verifyNoInteractions(users, notes);
    }

    @Test
    void googleUserCreatesNotesUnderTheirOwnAccount() throws Exception {
        User user = new User();
        user.setId(7L);
        when(users.findByEmail("learner@example.test")).thenReturn(Optional.of(user));
        when(notes.save(any(StudyNote.class))).thenAnswer(call -> call.getArgument(0));
        DefaultOAuth2User principal = new DefaultOAuth2User(List.of(),
            Map.of("sub", "google-sub", "email", "learner@example.test"), "sub");
        OAuth2AuthenticationToken authentication = new OAuth2AuthenticationToken(principal, List.of(), "google");

        mvc.perform(post("/api/study-notes").principal(authentication).contentType(MediaType.APPLICATION_JSON)
                .content("{\"videoId\":\"sample\"}"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.note.userId").value(7));
    }

    @Test
    void signedInUserCannotModifyAnotherUsersNote() throws Exception {
        User user = new User();
        user.setId(7L);
        when(users.findByUsername("learner")).thenReturn(Optional.of(user));
        UsernamePasswordAuthenticationToken authentication =
            new UsernamePasswordAuthenticationToken("learner", null, List.of());

        mvc.perform(put("/api/study-notes/1").principal(authentication)
                .contentType(MediaType.APPLICATION_JSON).content("{}"))
            .andExpect(status().isNotFound());
        mvc.perform(delete("/api/study-notes/1").principal(authentication))
            .andExpect(status().isNotFound());
        verify(notes, times(2)).findByIdAndUserId(1L, 7L);
        verifyNoMoreInteractions(notes);
    }
}
