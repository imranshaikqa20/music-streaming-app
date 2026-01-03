package com.example.music.controller;

import com.example.music.entity.Playlist;
import com.example.music.entity.PlaylistSong;
import com.example.music.repository.PlaylistRepository;
import com.example.music.repository.PlaylistSongRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/playlists")
@CrossOrigin(origins = "http://localhost:3000")
public class PlaylistController {

    @Autowired
    private PlaylistRepository playlistRepo;

    @Autowired
    private PlaylistSongRepository songRepo;

    @PostMapping("/user/{userId}")
    public Playlist createPlaylist(@PathVariable Long userId,
                                   @RequestBody Playlist playlist) {
        playlist.setUserId(userId);
        return playlistRepo.save(playlist);
    }

    @GetMapping("/user/{userId}")
    public List<Playlist> getPlaylists(@PathVariable Long userId) {
        return playlistRepo.findByUserId(userId);
    }

    @PostMapping("/{playlistId}/songs")
    public PlaylistSong addSong(@PathVariable Long playlistId,
                                @RequestBody PlaylistSong song) {
        song.setPlaylistId(playlistId);
        return songRepo.save(song);
    }

    @GetMapping("/{playlistId}/songs")
    public List<PlaylistSong> getSongs(@PathVariable Long playlistId) {
        return songRepo.findByPlaylistId(playlistId);
    }

    @DeleteMapping("/{playlistId}")
    public void deletePlaylist(@PathVariable Long playlistId) {
        songRepo.deleteAll(songRepo.findByPlaylistId(playlistId));
        playlistRepo.deleteById(playlistId);
    }
}
