package com.example.finance.followread;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@Service
public class StudyNoteService {

    private final StudyNoteRepository noteRepository;

    public StudyNoteService(StudyNoteRepository noteRepository) {
        this.noteRepository = noteRepository;
    }

    public StudyNote create(String videoId, Long userId, String title, String contentJson, String contentHtml) {
        StudyNote note = new StudyNote();
        note.setVideoId(videoId);
        note.setUserId(userId);
        note.setTitle(title != null ? title : "Untitled Note");
        note.setContentJson(contentJson);
        note.setContentHtml(contentHtml);
        return noteRepository.save(note);
    }

    public StudyNote update(Long id, Long userId, String title, String contentJson, String contentHtml) {
        StudyNote note = getById(id, userId);
        if (title != null) note.setTitle(title);
        if (contentJson != null) note.setContentJson(contentJson);
        if (contentHtml != null) note.setContentHtml(contentHtml);
        return noteRepository.save(note);
    }

    public StudyNote getById(Long id, Long userId) {
        return noteRepository.findByIdAndUserId(id, userId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Note not found"));
    }

    public List<StudyNote> getByVideoAndUser(String videoId, Long userId) {
        return noteRepository.findByVideoIdAndUserIdOrderByUpdatedAtDesc(videoId, userId);
    }

    public List<StudyNote> getByUser(Long userId) {
        return noteRepository.findByUserIdOrderByUpdatedAtDesc(userId);
    }

    public void delete(Long id, Long userId) {
        noteRepository.delete(getById(id, userId));
    }
}
