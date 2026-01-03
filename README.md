Music App – Full Stack Music Streaming Application

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

&nbsp;   About the Project

•	Music App is a full-stack web-based music streaming application inspired by platforms like Spotify.

•	The application allows users to register, log in, search for songs, create playlists, add songs to playlists, and play music.

•	It is designed to demonstrate real-world full-stack application development using React on the frontend and Spring Boot on the backend.

•	The project focuses on user experience, clean UI, RESTful APIs, and smooth audio playback with waveform visualization.

•	This application is intended for learning, portfolio showcase, and interview demonstration purposes.

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

&nbsp;  Aim of the Project

•	To design and develop a real-world music streaming application.

•	To implement secure user authentication and authorization flow.

•	To allow users to manage personal playlists.

•	To integrate audio playback with waveform animation.

•	To gain hands-on experience in frontend–backend integration.

•	To understand REST API design, database relationships, and state management.

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

&nbsp;  Project Summary

•	Music App provides a seamless platform for users to explore and organize music.

•	Users can create an account, log in securely, and search for songs using an external music API.

•	The application allows users to create multiple playlists and add songs to them.

•	Songs can be played and paused with an interactive waveform visualization.

•	The system follows a clean architecture, separating frontend, backend, and database layers.

•	All operations are handled through RESTful APIs.

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

&nbsp;   Introduction

•	Music streaming applications are widely used and require efficient handling of users, media, and playlists.

•	Music App is a simplified version of a commercial music platform, focusing on core functionalities.

•	The project avoids licensing complexity and instead emphasizes technical implementation.

•	It demonstrates how modern web applications are built using React for UI and Spring Boot for backend services.

•	This project is ideal for showcasing full-stack development skills.

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_    

&nbsp;  Technology Stack

🔹 Frontend

•	React.js – Component-based UI development

•	JavaScript (ES6+) – Application logic

•	HTML5 \& CSS3 – UI structure and styling

•	Axios – HTTP client for API communication

•	WaveSurfer.js – Audio waveform visualization

•	React Router – Page navigation

🔹 Backend

•	Java

•	Spring Boot – Backend framework

•	Spring Web – RESTful API development

•	Spring Data JPA – Database interaction

•	Hibernate – ORM framework

•	MySQL – Relational database

🔹 Tools \& Utilities

•	Node.js \& npm

•	Maven

•	Git \& GitHub

•	Postman – API testing

•	VS Code / IntelliJ IDEA

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

&nbsp;User Roles

User

•	Register a new account

•	Log in securely

•	Search for songs

•	Create playlists

•	Add songs to playlists

•	View playlist songs

•	Play and pause songs

•	Delete playlists

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

&nbsp;Use Cases (Detailed)

1️  User Registration

•	Users can create a new account using username, email, and password.

•	Input validation ensures required fields are provided.

•	Successfully registered users are redirected to the Login page.

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

2️  User Login

•	Registered users can log in using email and password.

•	User authentication data is stored in local storage.

•	After successful login, users are redirected to the Search page.

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

3️  Search Songs

•	Users can search for songs by name.

•	Search results are fetched from an external music API.

•	Each song displays name, artist, and play option.

•	Users can add songs directly to playlists from search results.

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

4️  Create Playlist

•	Users can create multiple playlists.

•	Each playlist is associated with the logged-in user.

•	Playlist names are stored in the database.

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

5️ Add Songs to Playlist

•	Songs from the search page can be added to any selected playlist.

•	Song details such as song name, artist name, and audio URL are stored.

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

6️  View Playlist Songs

•	Clicking on a playlist loads all songs added to that playlist.

•	Songs are fetched dynamically using playlist ID.

•	The UI updates without page reload.

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

7️  Play / Pause Songs with Waveform

•	Songs can be played and paused.

•	A waveform animation is displayed during playback.

•	Audio playback is implemented using WaveSurfer.js.

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

8️  Delete Playlist

•	Users can delete a playlist.

•	Deleting a playlist removes all associated songs.

•	Confirmation is shown before deletion.

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

🖥️ Screenshots \& Functionality Explanation

🔐 Login Page

•	Spotify-style dark UI

•	Login form with validation

•	Sign-up navigation option

!\[Login](screenshots/auth/login.png)





Functionality:

•	Authenticates user

•	Stores user details in local storage

•	Redirects to Search page

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

📝 Register Page

•	User registration form

•	Simple and clean UI

!\[Register](screenshots/auth/Registerpage.png)



Functionality:

•	Creates new user account

•	Redirects to Login page

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

🔍 Search Page

•	Song search input

•	Search results list

!\[Search](screenshots/search/Addtoplaylist.png)

!\[Search](screenshots/search/Logoutbutton.png)

!\[Search](screenshots/search/Playsearchsong.png)

!\[Search](screenshots/search/Searchpage.png)

!\[Search](screenshots/search/Searchsong.png)

!\[Search](screenshots/search/Songaddedtoplaylist.png)

!\[Search](screenshots/search/Songslist.png

Functionality:

•	Fetches songs using API

•	Add songs to playlists

•	Navigate to Playlist page

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

🎶 Playlist Page

•	Displays user playlists

•	Shows songs inside selected playlist



!\[Playlist](screenshots/playlist/Addedsong.png)

!\[Playlist](screenshots/playlist/Addedsongplay.png)

!\[Playlist](screenshots/playlist/Beforecreatingplaylist.png)

!\[Playlist](screenshots/playlist/Deleteplaylistoption.png)

!\[Playlist](screenshots/playlist/Namegivenplaylist.png)

!\[Playlist](screenshots/playlist/Playlistpage.png)

!\[Playlist](screenshots/playlist/Usercreatedplaylist.png)

Functionality:

•	Create and delete playlists

•	Load playlist songs dynamically

•	Play / Pause songs with waveform

•	Navigate back to Search page

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

&nbsp; Application Flow

Register → Login → Search Songs → Create Playlist → Add Songs → Play Music

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

&nbsp;  Conclusion

•	Music App successfully demonstrates a full-stack music streaming system.

•	The project covers frontend UI, backend APIs, database management, and audio playback.

•	It provides hands-on experience with real-world application flow.

•	The application is scalable and can be extended with advanced features.

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

&nbsp;  Future Enhancements

•	JWT-based authentication

•	Global mini music player

•	Remove individual songs from playlist

•	User profile management

•	Playlist sharing

•	Responsive mobile design

•	Docker and cloud deployment





