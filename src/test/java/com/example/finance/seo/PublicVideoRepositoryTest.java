package com.example.finance.seo;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.example.finance.followread.SubtitleSegment;
import com.example.finance.followread.SubtitleSegmentRepository;
import com.example.finance.followread.YoutubeVideo;
import com.example.finance.followread.YoutubeVideoRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest(properties = {
    "spring.datasource.url=jdbc:sqlite::memory:",
    "spring.datasource.hikari.maximum-pool-size=1",
    "spring.jpa.hibernate.ddl-auto=create-drop",
    "spring.config.import="
})
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
class PublicVideoRepositoryTest {
    @Autowired YoutubeVideoRepository videos;
    @Autowired SubtitleSegmentRepository subtitles;

    @Test void onlyCompletedVideosWithReadableCaptionsArePublic() {
        var valid = video("valid", "completed");
        var blank = video("blank", "completed");
        var processing = video("processing", "parsing");
        video("missing", "completed");
        caption(valid, "Original caption", "  ");
        caption(blank, "  ", "  ");
        caption(processing, "Not ready yet", null);
        assertThat(videos.findPublicVideos()).extracting(YoutubeVideo::getVideoId).containsExactly("valid");
        assertThat(videos.existsPublicVideo("valid")).isTrue();
        for (String id : new String[]{"blank", "processing", "missing", "unknown"}) {
            assertThat(videos.existsPublicVideo(id)).isFalse();
        }
    }

    @Test void catalogKeepsPinnedVideosFirstAndSerializesOnlyListFields() {
        var pinned = video("pinned", "completed");
        pinned.setPinned(true);
        pinned.setDescription("Description for the detail page");
        pinned.setAiSummary("Summary for the detail page");
        videos.saveAndFlush(pinned);
        video("processing", "parsing");

        var catalog = videos.findAllProjectedByOrderByPinnedDescPinnedAtDescCreatedAtDesc();

        assertThat(catalog).extracting(YoutubeVideoRepository.CatalogEntry::getVideoId)
            .containsExactly("pinned", "processing");
        var json = new ObjectMapper().valueToTree(catalog);
        assertThat(json.get(0).path("pinned").asBoolean()).isTrue();
        assertThat(json.get(1).path("status").asText()).isEqualTo("parsing");
        assertThat(json.get(0).size()).isEqualTo(11);
        assertThat(json.get(0).has("description")).isFalse();
        assertThat(json.get(0).has("aiSummary")).isFalse();
    }

    private YoutubeVideo video(String id, String status) {
        var video = new YoutubeVideo();
        video.setVideoId(id); video.setTitle(id); video.setDuration(60);
        video.setSourceUrl("https://www.youtube.com/watch?v=" + id); video.setStatus(status);
        return videos.saveAndFlush(video);
    }

    private void caption(YoutubeVideo video, String raw, String clean) {
        var segment = new SubtitleSegment();
        segment.setVideoId(video.getId()); segment.setStartTime(0.0); segment.setEndTime(1.0);
        segment.setSegmentOrder(0); segment.setRawText(raw); segment.setCleanText(clean);
        subtitles.saveAndFlush(segment);
        if (!raw.isBlank() && (clean == null || clean.isBlank())) {
            assertThat(segment.getDisplayText()).isEqualTo(raw);
        }
    }
}
