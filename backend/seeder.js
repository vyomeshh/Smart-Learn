const mongoose = require('mongoose');
const Course = require('./Course');

const db = "mongodb://localhost:27017/smart-edu";

const courses = [
    {
        title: "Responsive Web Design Certification",
        description: "In this course, you'll learn the languages that developers use to build webpages: HTML (Hypertext Markup Language) for content, and CSS (Cascading Style Sheets) for design.",
        imageUrl: "/images/course-html.svg",
        lessons: [
            {
                title: "Introduction to Basic HTML",
                content: "HTML is the foundation of all web pages. It provides the structure for a page by using elements, which are enclosed in angle brackets. Let's start by building a simple web page.",
                quizzes: [
                    { question: "What does HTML stand for?", options: ["Hyper Tool Markup Language", "Hypertext Markup Language", "High-level Text Language", "Home Tool Management Link"], correctAnswer: "Hypertext Markup Language" }
                ]
            },
            {
                title: "Headings and Paragraphs",
                content: "Headings (h1-h6) are used for titles and subtitles. The <h1> element is the main heading, and it gets smaller as you go to <h6>. The <p> element is used for paragraphs of text.",
                quizzes: [
                    { question: "Which element produces the largest heading?", options: ["h6", "h1", "h4", "p"], correctAnswer: "h1" }
                ]
            },
            {
                title: "Commenting in HTML",
                content: "You can add comments to your code for notes. Comments start with <!-- and end with -->. The browser will not display them. For example: <!-- This is a comment -->.",
                quizzes: [
                    { question: "How do you correctly write a comment in HTML?", options: ["// This is a comment", "/* This is a comment */", "<!-- This is a comment -->", "<-- This is a comment -->"], correctAnswer: "<!-- This is a comment -->" }
                ]
            },
            {
                title: "Semantic HTML Elements",
                content: "HTML5 introduced semantic elements like <main>, <header>, <footer>, <nav>, and <article>. These elements clearly describe their meaning to both the browser and the developer.",
                quizzes: [
                    { question: "Which HTML5 element is used to contain the main content of a document?", options: ["<content>", "<main>", "<body>", "<article>"], correctAnswer: "<main>" }
                ]
            },
            {
                title: "Adding Images to Your Website",
                content: "You can add images using the <img> element. It is a self-closing tag and must have an 'src' attribute for the image URL and an 'alt' attribute for accessibility.",
                quizzes: [
                    { question: "Which attribute of an <img> tag is required for accessibility?", options: ["src", "href", "alt", "title"], correctAnswer: "alt" }
                ]
            },
            {
                title: "Linking to External Pages",
                content: "The anchor element <a> is used to create links. The link's destination is specified in the 'href' attribute. Text between the opening and closing <a> tags is the link text.",
                quizzes: [
                    { question: "Which attribute specifies a link's destination URL?", options: ["src", "link", "href", "dest"], correctAnswer: "href" }
                ]
            },
            {
                title: "Linking to Internal Sections",
                content: "You can use an <a> tag to link to another part of the same page. To do this, give the destination element an 'id' attribute, and set the link's 'href' to '#your-id-name'.",
                quizzes: [
                    { question: "What character must precede an id name in an internal link's href?", options: [".", "/", "#", "&"], correctAnswer: "#" }
                ]
            },
            {
                title: "Creating Lists",
                content: "HTML has unordered lists <ul> for bullet points and ordered lists <ol> for numbered items. Each item in the list is created with a list item <li> element.",
                quizzes: [
                    { question: "Which tag creates a numbered list?", options: ["<ul>", "<dl>", "<ol>", "<li>"], correctAnswer: "<ol>" }
                ]
            },
            {
                title: "Creating Forms",
                content: "The <form> element is a container for user input. It needs an 'action' attribute that tells it where to send the form data. Input fields are created with the <input> element.",
                quizzes: [
                    { question: "What attribute of a form specifies where to send the data?", options: ["action", "method", "target", "send"], correctAnswer: "action" }
                ]
            },
            {
                title: "Text and Password Inputs",
                content: "The most common input type is 'text'. A text field allows the user to type in any single line of text. The 'password' type obscures the characters being typed.",
                quizzes: [
                    { question: "Which input type hides the characters as they are typed?", options: ["type='hidden'", "type='text'", "type='password'", "type='secure'"], correctAnswer: "type='password'" }
                ]
            },
            {
                title: "Form Placeholders",
                content: "The 'placeholder' attribute on an input field provides a hint to the user about what kind of information to enter. The placeholder text disappears once the user starts typing.",
                quizzes: [
                    { question: "What attribute provides a text hint inside an input field?", options: ["value", "hint", "placeholder", "text"], correctAnswer: "placeholder" }
                ]
            },
            {
                title: "Radio Buttons",
                content: "Radio buttons allow a user to select only one of a limited number of choices. All related radio buttons should share the same 'name' attribute.",
                quizzes: [
                    { question: "What attribute must be the same for related radio buttons?", options: ["id", "name", "value", "type"], correctAnswer: "name" }
                ]
            },
            {
                title: "Checkboxes",
                content: "Checkboxes are a type of input that allows a user to select one or more options from a list. Each checkbox can be selected independently.",
                quizzes: [
                    { question: "What is the key difference between radio buttons and checkboxes?", options: ["Checkboxes are square", "You can select multiple checkboxes", "Radio buttons require a name", "Checkboxes are for numbers only"], correctAnswer: "You can select multiple checkboxes" }
                ]
            },
            {
                title: "The 'required' Attribute",
                content: "You can make an input field required by adding the 'required' attribute. This means the user cannot submit the form until they have filled out that field.",
                quizzes: [
                    { question: "How do you make an input field mandatory?", options: ["Add the 'mandatory' attribute", "Add the 'required' attribute", "Add the 'must-fill' attribute", "Use CSS to style it"], correctAnswer: "Add the 'required' attribute" }
                ]
            },
            {
                title: "Submit Buttons",
                content: "A submit button is used to submit the form data to the server. You can create one with <button type='submit'>Submit</button>.",
                quizzes: [
                    { question: "What is the 'type' attribute for a form submission button?", options: ["type='button'", "type='submit'", "type='send'", "type='action'"], correctAnswer: "type='submit'" }
                ]
            }
        ]
    }
];



const seedDB = async () => {
    try {
        await mongoose.connect(db, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("MongoDB connected for seeding...");
        await Course.deleteMany({});
        console.log("Existing courses cleared.");
        await Course.insertMany(courses);
        console.log("New, comprehensive course has been added successfully!");
    } catch (error) {
        console.error("Error seeding the database:", error);
    } finally {
        mongoose.connection.close();
        console.log("MongoDB connection closed.");
    }
};


seedDB();
