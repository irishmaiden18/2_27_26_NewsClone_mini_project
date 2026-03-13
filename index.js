// API URLs
const idsURL = "https://hacker-news.firebaseio.com/v0/beststories.json"
const detailURL = "https://hacker-news.firebaseio.com/v0/item/"

// DOM Elements
const storiesArea = document.querySelector("#stories-area")

// Variables
let score = 230
const title = "Story 1"
let comments = 30
const author = "bob"
const url = "https://www.google.com"

let ids = []
let story = {}
let comment = {}

// Functions

// initialize the page
async function initialize() {

    // get the id's for the top 200 stories 
    await getStoryIds()

    // cycle through each story and get the details
    await cycleThroughStories(ids)
}

// get's the id's for the top 200 stories, saves them to a variable and logs them to the terminal
async function getStoryIds() {
    const response = await fetch(idsURL)
    ids = await response.json()

    console.log(ids)
}

// cycles through each storyId and applies the getStoryDetails function to each ID in the given array
function cycleThroughStories(array) {
    array.forEach((storyId) => {
        getStoryDetails(storyId)
        // displayStory(story)
    })
}

// gets the story details for a particular storyId, saves them to a variable and logs the details to the console
async function getStoryDetails(storyId) {
    const response = await fetch(detailURL + storyId + ".json")
    story = await response.json()

    console.log(story)

    const newStory = document.createElement("li")
    newStory.innerHTML = `<p><span class="score">${story.score} points</span> - <span class="title"><a href=${story.url}>${story.title}</a></span></p>\n<p><span class="comments">${story.descendants} comments</span> - submitted by <span class="author">${story.by}</span>`
    
    const commentButton = document.createElement("button")
    commentButton.textContent = "View Comments"
    commentButton.classList.add("comment-button")
    commentButton.addEventListener("click", () => {
        if (story.descendants > 0) {
            cycleComments(story, newStory)
        } else {
            const newContent = document.createElement("p")
            newContent.textContent = "No comments to display"
            newStory.append(newContent)
        }
    })
    newStory.append(commentButton)
    storiesArea.append(newStory)
}

function cycleComments(story, newStory) {
    story.kids.forEach((comment) => {
        getComment(comment, newStory)
    })
}

async function getComment(commentId, newStory) {
    const response = await fetch(detailURL + commentId + ".json")
    comment = await response.json()

    console.log(comment)

    const newComment = document.createElement("div")
    newComment.classList.add("comment")
    
    const newCommentText = document.createElement("p")
    newCommentText.innerHTML = comment.text
    newComment.append(newCommentText)

    const newCommentAuthor = document.createElement("p")
    newCommentAuthor.textContent = comment.by
    newComment.append(newCommentAuthor)

    newStory.append(newComment)
}




initialize()