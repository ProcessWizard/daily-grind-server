# Build a Basic Express.js  Server - 12 Lab 1


### Project Requirements

The task is to build a basic web server using Node.js and Express that can serve their homepage and a contact page.

## Objectives
-Set up a Node.js project and manage dependencies.
-Create a basic Express.js server.
-Implement routing to handle specific URL requests.
-Serve static HTML files in response to requests.

## Overview
After setting up a new project directory, I initialize it with npm init -y. Then, installed express. Ran the git initialization. Created a server.js file under the root directory. Created two HTML files under the Public folder. Added  h1 tags with required text. 

With in the server.js file, imported Express. Defined the app, port and path. Created a listener for the port. Used app get and app use function for the route. Edited code to use app get only.


### Built with

- [Node](https://nodejs.org/) - Node
- [Express.js](https://expressjs.com/) - Express framework


### Issues:
Local host was displaying the folder path and not the file. I was using app get and app use function for the route. Discovered that this was redundant. After speaking with Bryan, discovered that I had a redundant terminal that was preventing the local host from loading the new data.


## Acknowledgments
Bryan Santos
Parsa Ahmadi Nasab Emran