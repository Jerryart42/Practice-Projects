### Prompt
The owners of a local restaurant, What’s Fare is Fair, have decided to invest
some money into a homegrown web application to better serve their
customers. They’ve reached out to you, an eager software engineer, to help
craft a lightweight application that can display their *landing page*, 
*static menu*, and *operating hours*.

### Plan
This business needs only a simple web server to serve static content to its customers.
In this case you only need to support three web pages of content.

![project blueprint](images/image.png)
- As customers visit the restaurant's site, the Fastify app will efficiently route them to the requested pages. 
- Leveraging Node's single-threaded event loop, Fastify handles incoming requests asynchronously.
- Each request represents a customer's attempt to access a specific page via a URL.
- Despite running on a single thread, Node's nonblocking architecture allows it to handle multiple requests concurrently by offloading tasks (like database queries or file reads) to the background.
  
![development workflow](images/Screenshot%202026-12-13%20060008.png)

### Menu 
![Menu Page](images/Screenshot%202026-12-13%20062542.png)

### Operating Hours
![Operating Hours Page](images/Screenshot%202026-12-13%20062601.png)
