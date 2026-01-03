package com.example.music.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "playlist_songs")
public class PlaylistSong {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "playlist_id", nullable = false)
    private Long playlistId;

    private Long songId;
    private String songName;
    private String artistName;

    @Column(length = 2000)
    private String audioUrl;

    // getters & setters
    public Long getId() { return id; }
    public Long getPlaylistId() { return playlistId; }
    public Long getSongId() { return songId; }
    public String getSongName() { return songName; }
    public String getArtistName() { return artistName; }
    public String getAudioUrl() { return audioUrl; }

    public void setId(Long id) { this.id = id; }
    public void setPlaylistId(Long playlistId) { this.playlistId = playlistId; }
    public void setSongId(Long songId) { this.songId = songId; }
    public void setSongName(String songName) { this.songName = songName; }
    public void setArtistName(String artistName) { this.artistName = artistName; }
    public void setAudioUrl(String audioUrl) { this.audioUrl = audioUrl; }
}
