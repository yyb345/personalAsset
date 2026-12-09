package com.example.finance;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.Instant;

@Entity
@Table(name = "guest_visitors")
public class GuestVisitor {
    @Id
    @Column(name = "user_id", length = 38)
    private String userId;

    @Column(name = "ip_address", nullable = false, length = 45)
    private String ipAddress;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    protected GuestVisitor() {
    }

    GuestVisitor(String userId, String ipAddress, Instant createdAt) {
        this.userId = userId;
        this.ipAddress = ipAddress;
        this.createdAt = createdAt;
    }

    public String getUserId() {
        return userId;
    }

    public String getIpAddress() {
        return ipAddress;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }
}
