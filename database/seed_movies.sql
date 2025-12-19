-- ========================================
-- MOVIE TICKET BOOKING SYSTEM - MOVIE SEED DATA
-- ========================================
-- Run this script AFTER creating the schema (schema.sql)
-- It will insert 50 movies into the `movies` table.
-- Safe to re-run if you first clear movies:
--   DELETE FROM movies;

INSERT INTO movies (title, description, genre, duration, poster_url) VALUES
-- 1
('Avengers: Endgame', 'The epic conclusion to the Infinity Saga. The Avengers assemble once more to reverse the damage caused by Thanos.', 'Action, Adventure', 181, 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500'),
-- 2
('Inception', 'A thief who steals corporate secrets through dream-sharing technology is given the task of planting an idea.', 'Sci-Fi, Thriller', 148, 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=500'),
-- 3
('The Dark Knight', 'Batman must accept one of the greatest psychological and physical tests to fight injustice.', 'Action, Crime', 152, 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500'),
-- 4
('Interstellar', 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity survival.', 'Sci-Fi, Drama', 169, 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=500'),
-- 5
('Parasite', 'A poor family schemes to become employed by a wealthy family and infiltrate their household.', 'Thriller, Drama', 132, 'https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=500'),
-- 6
('Joker', 'A mentally troubled comedian is disregarded and mistreated by society, leading him to a life of crime.', 'Crime, Drama', 122, 'https://images.unsplash.com/photo-1512070679279-8988d32161be?w=500'),
-- 7
('Titanic', 'A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious, ill-fated R.M.S. Titanic.', 'Romance, Drama', 195, 'https://images.unsplash.com/photo-1524678714210-9917a6c619c4?w=500'),
-- 8
('Avatar', 'A paraplegic Marine is dispatched to the moon Pandora on a unique mission but becomes torn between following orders and protecting an alien civilization.', 'Sci-Fi, Adventure', 162, 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=500'),
-- 9
('The Matrix', 'A computer hacker learns about the true nature of his reality and his role in the war against its controllers.', 'Sci-Fi, Action', 136, 'https://images.unsplash.com/photo-1514516079182-1f2d0638f1a5?w=500'),
-- 10
('Fight Club', 'An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into much more.', 'Drama', 139, 'https://images.unsplash.com/photo-1529424301806-4be0bb154e36?w=500'),
-- 11
('Forrest Gump', 'The presidencies of Kennedy and Johnson, Vietnam, Watergate, and other history unfold through the perspective of an Alabama man.', 'Drama, Romance', 142, 'https://images.unsplash.com/photo-1500534314211-0a24cd03f2c0?w=500'),
-- 12
('The Shawshank Redemption', 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.', 'Drama', 142, 'https://images.unsplash.com/photo-1517602302552-471fe67acf66?w=500'),
-- 13
('Pulp Fiction', 'The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.', 'Crime, Drama', 154, 'https://images.unsplash.com/photo-1460881680858-30d872d5b530?w=500'),
-- 14
('The Godfather', 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.', 'Crime, Drama', 175, 'https://images.unsplash.com/photo-1517602381-82a6b39a7d8a?w=500'),
-- 15
('The Lord of the Rings: The Fellowship of the Ring', 'A meek Hobbit and eight companions set out on a journey to destroy the One Ring.', 'Fantasy, Adventure', 178, 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500'),
-- 16
('The Lord of the Rings: The Two Towers', 'While Frodo and Sam edge closer to Mordor, the divided fellowship makes a stand against Saurons new ally, Saruman.', 'Fantasy, Adventure', 179, 'https://images.unsplash.com/photo-1526311118448-4aa1aa1e3b22?w=500'),
-- 17
('The Lord of the Rings: The Return of the King', 'Gandalf and Aragorn lead the World of Men against Saurons army to draw his gaze from Frodo and Sam as they approach Mount Doom.', 'Fantasy, Adventure', 201, 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?w=500'),
-- 18
('Gladiator', 'A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family.', 'Action, Drama', 155, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=500'),
-- 19
('The Lion King', 'Lion prince Simba and his father are targeted by his bitter uncle, who wants to ascend the throne himself.', 'Animation, Adventure', 88, 'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?w=500'),
-- 20
('Toy Story', 'A cowboy doll is profoundly threatened and jealous when a new spaceman figure supplants him as top toy.', 'Animation, Adventure', 81, 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?w=500'),
-- 21
('Spider-Man: No Way Home', 'Peter Parker navigates the fallout of his identity being exposed to the world and opens the multiverse.', 'Action, Adventure', 148, 'https://images.unsplash.com/photo-1504208434309-cb69f4fe52b0?w=500'),
-- 22
('Black Panther', 'TChalla returns home to Wakanda to serve as king and face a challenger with a dark past.', 'Action, Adventure', 134, 'https://images.unsplash.com/photo-1519681399980-4f3c0bca2758?w=500'),
-- 23
('Doctor Strange', 'A former neurosurgeon embarks on a journey of healing only to be drawn into the world of the mystic arts.', 'Action, Fantasy', 115, 'https://images.unsplash.com/photo-1515238152791-8216bfdf89a7?w=500'),
-- 24
('Guardians of the Galaxy', 'A group of intergalactic criminals must pull together to stop a fanatical warrior with plans to purge the universe.', 'Action, Sci-Fi', 121, 'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=500'),
-- 25
('Captain America: Civil War', 'Political involvement in the Avengers affairs causes a rift between Captain America and Iron Man.', 'Action, Sci-Fi', 147, 'https://images.unsplash.com/photo-1517816743773-6e0fd518b4a6?w=500'),
-- 26
('Iron Man', 'After being held captive, billionaire engineer Tony Stark builds a high-tech suit of armor to escape.', 'Action, Sci-Fi', 126, 'https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?w=500'),
-- 27
('Thor: Ragnarok', 'Imprisoned on the other side of the universe, Thor must race against time to stop Ragnarok.', 'Action, Fantasy', 130, 'https://images.unsplash.com/photo-1515165562835-c4c9e0737eaa?w=500'),
-- 28
('Ant-Man', 'Equipped with a suit that allows him to shrink in scale but increase in strength, a con-man must help his mentor.', 'Action, Sci-Fi', 117, 'https://images.unsplash.com/photo-1500031292539-26802c31c4a2?w=500'),
-- 29
('Captain Marvel', 'Carol Danvers becomes one of the universe’s most powerful heroes when Earth is caught in a galactic war.', 'Action, Sci-Fi', 123, 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500'),
-- 30
('Shang-Chi and the Legend of the Ten Rings', 'Shang-Chi confronts the past he thought he left behind when he is drawn into the web of the mysterious Ten Rings.', 'Action, Fantasy', 132, 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=500'),
-- 31
('The Social Network', 'The story of the founders of Facebook as they face personal and legal complications.', 'Drama', 120, 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500'),
-- 32
('Whiplash', 'A promising young drummer enrolls at a cut-throat music conservatory where his dreams may be destroyed.', 'Drama, Music', 107, 'https://images.unsplash.com/photo-1446059897364-24856e27fe1b?w=500'),
-- 33
('La La Land', 'While navigating their careers in Los Angeles, a pianist and an actress fall in love.', 'Romance, Music', 128, 'https://images.unsplash.com/photo-1520694478166-daaaaec95b69?w=500'),
-- 34
('Mad Max: Fury Road', 'In a post-apocalyptic wasteland, Max helps a rebellious woman and a group of female prisoners.', 'Action, Adventure', 120, 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=500'),
-- 35
('Dune', 'A gifted young man must travel to the most dangerous planet in the universe to ensure the future of his people.', 'Sci-Fi, Adventure', 155, 'https://images.unsplash.com/photo-1500534314211-0a24cd03f2c0?w=500'),
-- 36
('Blade Runner 2049', 'A young blade runner uncovers a long-buried secret that leads him to track down former blade runner Rick Deckard.', 'Sci-Fi, Mystery', 164, 'https://images.unsplash.com/photo-1520350091434-3a8c1f4b3b87?w=500'),
-- 37
('The Prestige', 'Two stage magicians engage in a competitive rivalry that leads them down a path of obsession and deceit.', 'Drama, Mystery', 130, 'https://images.unsplash.com/photo-1517602389-26c2a4ccf757?w=500'),
-- 38
('Memento', 'A man with short-term memory loss attempts to track down his wife’s murderer.', 'Mystery, Thriller', 113, 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=500'),
-- 39
('The Wolf of Wall Street', 'Based on the true story of Jordan Belfort, from his rise to a wealthy stockbroker to his fall involving crime and corruption.', 'Biography, Comedy', 180, 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500'),
-- 40
('Inglourious Basterds', 'In Nazi-occupied France, a group of Jewish U.S. soldiers plan to assassinate Nazi leaders.', 'Adventure, Drama', 153, 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=500'),
-- 41
('The Departed', 'An undercover cop and a mole in the police attempt to identify each other while infiltrating an Irish gang.', 'Crime, Thriller', 151, 'https://images.unsplash.com/photo-1522204510102-39d81a12e493?w=500'),
-- 42
('Se7en', 'Two detectives hunt a serial killer who uses the seven deadly sins as his motives.', 'Crime, Thriller', 127, 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500'),
-- 43
('The Silence of the Lambs', 'A young F.B.I. cadet must confide in an incarcerated cannibal killer to catch another serial killer.', 'Crime, Thriller', 118, 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500'),
-- 44
('Saving Private Ryan', 'Following the Normandy Landings, a group of soldiers go behind enemy lines to retrieve a paratrooper.', 'Drama, War', 169, 'https://images.unsplash.com/photo-1500534314211-0a24cd03f2c0?w=500'),
-- 45
('Braveheart', 'Scottish warrior William Wallace leads his countrymen in a rebellion.', 'Biography, History', 178, 'https://images.unsplash.com/photo-1500534314211-0a24cd03f2c0?w=500'),
-- 46
('The Green Mile', 'The lives of guards on Death Row are affected by one of their charges who has a mysterious gift.', 'Drama, Fantasy', 189, 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500'),
-- 47
('The Truman Show', 'An insurance salesman discovers his whole life is actually a reality TV show.', 'Comedy, Drama', 103, 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500'),
-- 48
('Back to the Future', 'Marty McFly is accidentally sent thirty years into the past in a time-traveling DeLorean.', 'Adventure, Comedy', 116, 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500'),
-- 49
('Jurassic Park', 'A pragmatic paleontologist visiting an almost complete theme park is tasked with protecting children after a power failure.', 'Adventure, Sci-Fi', 127, 'https://images.unsplash.com/photo-1500534314211-0a24cd03f2c0?w=500'),
-- 50
('The Dark Knight Rises', 'Eight years after the Joker''s reign, Batman must protect Gotham City from the brutal terrorist Bane.', 'Action, Thriller', 164, 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=500');


