# Docker helps in vertualization 
## Docker is a platform that helps developers build , share , run application with container
 

### Images are templates of project
- It is a kind of ready to use software read only template
- Images is made with source codes,libraries ,external dependencies and tools
- images can not be uploaded
- If you want to make change in image you have to create new image
- images can not run directly


### Container Running instance of image 
- Runnable instance of image 
- The container is a process that runs application with images 
- Container is an isolated process
- Means container run independently on computer 

# Docker Flow
``` Docker File -> (BUILD) -> Docker image -> (RUN) -> Docker Container ```

### What is Docker hub
-  Here we can download parent or base image 
- eg:- In Node.js project needs a base image of node.js 

# To download base or parent image
>> docker pull node


# To create and run ubuntu image 
>> docker run -it ubuntu


# To build
>> docker build -t myapp .


# To run in your local machine 
>> docker run -p 4500:4500 myapp

### Use PORT 0 to assign random PORT

<!-- if you want a specific extention (let .txt) not to build in Docker image . you just have to add .txt in 
.dockerignore file -->
# To get list of all container
>> docker ps -a

# Delete unused Images 
>> docker image rm [imageName]

# Delete in used Images 
>> docker image rm [imageName] -f

# Delete Container
>> docker container rm [containerName]    (include -f if container is running)

# Delete all images and Container at once
>> docker system prune -a

# How to make an image Version ?
>> docker build -t myapp:v2 .

# To Run v2 
>> docker run --name myapp-v2 -p 0:4500 myapp:v2

# Volumes in Docker
###### we want , whenever we change in project . it reflect in our system , there comes Volumes.
- install nodemon 
-  Add this in dockerfile 
   - RUN npm i -g nodemon
   - CMD [ "npm","run","dev" ]
- docker run --name myapp-container -p 4500:4500 --rm -v [path of index.js]:[Workdir] myapp  
    - docker run --name myapp-container -p 4500:4500 --rm -v D:\Coding\Docker\:/home/app myapp  



# Compose File
- create compose.yaml
- terminal 
>> docker compose up

# Share image on Docker Hub
- create repository in docker hub
- check are you logged in on Docker Desktop ? if not , run docker login 
- >> docker push [imageName]

### Make your App live with Docker 

- Make repo on docker hub
- make image of your app
- upload image on docker hub
- go to  [www.labs.play-with-docker.com]
- pull image from docker hub 
- build and run image

