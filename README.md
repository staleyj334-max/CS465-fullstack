# CS465-fullstack
CS-465 Full Stack Development (MEAN)

# Architecture
For the customer facing website, this project uses Express, Handlebars, and Node.js to create a server-side rendering (SSR) web application.
With this approach, the server injects data from the backend into handlebars templates and sends fully rendered HTML pages to the browser
whenever the user navigates to a new page. This approach works for the customer website because it has faster initial load times than the 
admin SPA, is better for search engine optimization (SEO), and the customer does not need the website to be as dynamic the way an admin would
so the full-page reloads when navigating between views is not as noticeable.

For the Admin single-page application (SPA), the project uses Angular to create a dynamic website that only updates specific components of
a page rather than triggering a full page reload every time the admin interacts with the UI. This approach has a slower first time load and
can be harder for web crawlers to index. The slower first load is compensated for by the page running much faster and updating more smoothly
as admins work on the page and perform CRUD operations while the difficulty with web crawlers is not an issue for the admin site since the 
customer facing site does not have that issue.

A NoSQL MongoDB database was used for this project because it naturally aligns with a JavaScript-based architecture via its native 
JSON/BSON compatibility. MongoDB stores records as BSON documents which directly map to JavaScript objects. MongoDB also does not have
strict schema requirements for database schema so records can have more or less fields compared to other records in the same collection
as long as it has all of the required fields. This also makes it easier to change the required fields later on.

# Functionality
JSON stands for JavaScript Object Notation and is only used to store data in simple key value pairs while JavaScript is a full programming
language. JavaScript is used throughout the stack as the programming language used in all of the functions and logic. JSON is used to store 
and send data. JSON payloads can be sent to the front end to fill in data within the UI or the to back end to create or update a database 
record.

# Testing
Each type of request for retrieval can be matched to a CRUD operation which also map to the different HTTP methods. Each Method gets and 
API endpoint that matches the CRUD operation, for example a read operation is a GET request which maps to /api/trips to GET a list of all
trips currently within the database. To test these endpoints I used Postman to test the various API endpoints by sending those corresponding
HTTP requests and getting the HTTP status code and JSON payload. This testing was also verified using MongoDB Compass to manually look through
database collections and compare them to what is expected based on what requests have been sent. This can also be used to test security by
checking that users can be authenticated and that certain HTTP requests can only be completed by authenticated users and rejected otherwise.

# Reflection
I learned a lot about how the various parts of a full MEAN stack work together to create a fully functional web application from backend
server and database operations to front end UI display and how those layers send information back and forth between them. I learned about
implementing token-based authentication with JWT, how routing between the various layers of a full stack application works, how the stack is 
kept organized, and how modular design can make iteration much easier later one. I also learned a lot about debugging in a full stack application
and updating methods that are deprecated and finding out how to solve a problem different ways because of old solutions becoming deprecated.
I also gained experience with tools like Postman and how they can be used to validate API endpoints
