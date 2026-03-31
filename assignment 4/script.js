class QAItem {
    constructor(id, question, answer) {
        this.id = id;
        this.question = question;
        this.answer = answer;
        this.isOpen = false;
    }

    renderHTML() {
        const item = document.createElement("article");
        item.className = "faq-item";
        item.id = `item-${this.id}`;

        const heading = document.createElement("h3");
        const button = document.createElement("button");
        button.className = "faq-question";
        button.setAttribute("aria-expanded", "false");
        button.setAttribute("aria-controls", this.id);

        const span = document.createElement("span");
        span.textContent = this.question;

        const cue = document.createElement("span");
        cue.className = "faq-cue";
        cue.setAttribute("aria-hidden", "true");
        cue.textContent = "+";

        const answerDiv = document.createElement("div");
        answerDiv.className = "faq-answer-shell";
        answerDiv.id = this.id;
        answerDiv.setAttribute("aria-hidden", "true");
        answerDiv.textContent = this.answer;

        button.append(span, cue);
        button.addEventListener("click", () => this.toggle(item, button, answerDiv, cue));
        heading.appendChild(button);
        item.append(heading, answerDiv);

        return item;
    }

    toggle(item, button, answerDiv, cue) {
        this.isOpen = !this.isOpen;
        item.classList.toggle("is-open", this.isOpen);
        button.setAttribute("aria-expanded", String(this.isOpen));
        answerDiv.setAttribute("aria-hidden", String(!this.isOpen));
        answerDiv.style.maxHeight = this.isOpen ? `${answerDiv.scrollHeight}px` : "0";
        cue.textContent = this.isOpen ? "-" : "+";
    }
}

const qaItems = [
    new QAItem(
        "faq-answer-1",
        "What is Object-Oriented Programming?",
        "Object-Oriented Programming is a programming paradigm that organizes code into objects, which contain data (properties) and methods (functions). It promotes code reusability, modularity, and easier maintenance through concepts like classes, inheritance, and encapsulation."
    ),
    new QAItem(
        "faq-answer-2",
        "What is a class in JavaScript?",
        "A class is a blueprint for creating objects with shared properties and methods. It's a template that defines the structure and behavior of objects. JavaScript classes are created using the 'class' keyword and can have constructors, properties, and methods that all instances will share."
    ),
    new QAItem(
        "faq-answer-3",
        "What is encapsulation?",
        "Encapsulation is the bundling of data (properties) and methods (functions) into a single unit called a class. It hides the internal details of an object and controls access to its data, which helps protect the integrity of the object and reduces complexity for users of the object."
    ),
    new QAItem(
        "faq-answer-4",
        "What is the difference between let, const, and var?",
        "var is function-scoped and can be redeclared, let is block-scoped and cannot be redeclared, and const is block-scoped and cannot be redeclared or reassigned. Modern JavaScript recommends using const by default, let when the variable needs to be reassigned, and avoiding var."
    )
];

window.addEventListener("load", () => {
    const container = document.getElementById("faq-list");
    qaItems.forEach((item) => container.appendChild(item.renderHTML()));
});
