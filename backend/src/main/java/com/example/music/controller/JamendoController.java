
package com.example.music.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

@RestController
@RequestMapping("/api/jamendo")
@CrossOrigin
public class JamendoController {

    private static final String CLIENT_ID = "66dfe246";

    @GetMapping("/search")
    public String search(@RequestParam String q) {
        String url = "https://api.jamendo.com/v3.0/tracks/?client_id="
                + CLIENT_ID + "&format=json&limit=10&search=" + q;
        return new RestTemplate().getForObject(url, String.class);
    }
}
