package com.example.finance.followread;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface StudyNoteRepository extends JpaRepository<StudyNote, Long> {
    Optional<StudyNote> findByIdAndUserId(Long id, Long userId);
    List<StudyNote> findByVideoIdAndUserIdOrderByUpdatedAtDesc(String videoId, Long userId);
    List<StudyNote> findByUserIdOrderByUpdatedAtDesc(Long userId);
}
