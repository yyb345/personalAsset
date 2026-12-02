package com.example.finance.followread;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface YoutubeVideoRepository extends JpaRepository<YoutubeVideo, Long> {
    @org.springframework.transaction.annotation.Transactional
    @org.springframework.data.jpa.repository.Modifying
    @org.springframework.data.jpa.repository.Query("update YoutubeVideo v set v.aiSummary = :summary where v.id = :id")
    int updateAiSummary(@org.springframework.data.repository.query.Param("id") Long id,
                        @org.springframework.data.repository.query.Param("summary") String summary);

    String PUBLIC_PREDICATE = "v.status = 'completed' and exists (select s.id from SubtitleSegment s where s.videoId = v.id "
        + "and (length(trim(coalesce(s.cleanText, ''))) > 0 or length(trim(coalesce(s.rawText, ''))) > 0))";

    @org.springframework.data.jpa.repository.Query("select v from YoutubeVideo v where " + PUBLIC_PREDICATE + " order by v.createdAt desc, v.id desc")
    List<YoutubeVideo> findPublicVideos();

    @org.springframework.data.jpa.repository.Query("select count(v) > 0 from YoutubeVideo v where v.videoId = :videoId and " + PUBLIC_PREDICATE)
    boolean existsPublicVideo(@org.springframework.data.repository.query.Param("videoId") String videoId);

    Optional<YoutubeVideo> findByVideoId(String videoId);
    List<YoutubeVideo> findByCreatedBy(Long userId);
    List<YoutubeVideo> findByStatus(String status);
    List<YoutubeVideo> findByCreatedByOrderByCreatedAtDesc(Long userId);
    List<YoutubeVideo> findAllByOrderByCreatedAtDesc();

    // 分页查询
    Page<YoutubeVideo> findAllByOrderByCreatedAtDesc(Pageable pageable);
    Page<YoutubeVideo> findByCreatedByOrderByCreatedAtDesc(Long userId, Pageable pageable);

    // 置顶优先排序的分页查询
    Page<YoutubeVideo> findAllByOrderByPinnedDescPinnedAtDescCreatedAtDesc(Pageable pageable);

    List<CatalogEntry> findAllProjectedByOrderByPinnedDescPinnedAtDescCreatedAtDesc();

    interface CatalogEntry {
        Long getId();
        String getVideoId();
        String getTitle();
        String getChannel();
        String getSubtitleLanguage();
        Integer getDuration();
        String getThumbnailUrl();
        String getStatus();
        Integer getSentenceCount();
        String getDifficultyLevel();
        Boolean getPinned();
    }
}

