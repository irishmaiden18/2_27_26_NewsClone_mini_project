//API URL

//DOM Elements
const storiesArea = document.querySelector("#stories-area")

//Variables
let score = 230
const title = "Story 1"
let comments = 30
const author = "bob"
const url = "https://www.google.com"

//Functions

const newStory = document.createElement("li")
newStory.innerHTML = `<p><span class="score">${score} points</span> - <span class="title"><a href=${url}>${title}</a></span></p>\n<p><span class="comments">${comments} comments</span> - submitted by <span class="author">${author}</span></p>`
storiesArea.append(newStory)
