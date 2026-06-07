Jag har skapat en scrumboard som består av två delar, den enda delen består av frontend och den andra delen består av backend

för att starta frontend delen så kör man i terminalen "npm run dev" för att köra den i development mode, och för att köra den i produktion så kör man först "npm run build" och sedan "npm run preview" så ska man få en länk som ser ut såhär:

http://localhost:4173/

För att starta backenden så behövs en till terminal som startar den, och de kör man med kommandot "node src/server.js", detta startar databasen.

Frontend - Delen som användaren ser på hemsidan

Backend - Delen som hanterar API:et och samspelet med SQLite databasen

Frontenden består av 2 filer index.html och main.js som innehåller sidans struktur samt logiken för scrumboarden

Backend hanterar CRUD-operationerna samt hanterar API:et och databasen, och ger funktionalitet för att skapa nya uppgifter, uppdatera dem till pågående samt avsluta dem.