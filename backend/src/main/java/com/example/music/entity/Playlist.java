package com.example.music.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "playlists")
public class Playlist {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    // getters & setters
    public Long getId() { return id; }
    public String getName() { return name; }
    public Long getUserId() { return userId; }

    public void setId(Long id) { this.id = id; }
    public void setName(String name) { this.name = name; }
    public void setUserId(Long userId) { this.userId = userId; }
}
