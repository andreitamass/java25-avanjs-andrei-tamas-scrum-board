const taskForm = document.querySelector("#task-form")
const taskBtn = document.querySelector("#create-task-btn")

const todoCard = document.querySelector("#todo")
const inprogressCard = document.querySelector("#inprogress")
const doneCard = document.querySelector("#done")

const titleTag = document.querySelector("#title")
const descriptionTag = document.querySelector("#description")
const categoryDrop = document.querySelector("#category")


taskBtn.addEventListener("click", () => {
    taskForm.style.display = "block"
})

taskForm.addEventListener("submit", async (event) => {
    event.preventDefault()
    const title = titleTag.value 
    const description = descriptionTag.value 
    const category = categoryDrop.value 
    const timestamp = new Date()

    const task = {
        title: title,
        description: description,
        category: category,
        timestamp: timestamp,
        status: "new",
        person: null
    }

    await fetch("http://localhost:3000/tasks", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(task)
    })
    init()
    

})

    async function init() {
        const response = await fetch("http://localhost:3000/tasks")

        todoCard.innerHTML = "" 
        inprogressCard.innerHTML = ""
        doneCard.innerHTML = ""

        const cardOne = document.createElement("h2")
        cardOne.textContent = "To do"
        
        const cardTwo = document.createElement("h2")
        cardTwo.textContent = "In Progress"

        const cardThree = document.createElement("h2")
        cardThree.textContent = "Done"
        
        todoCard.append(cardOne)
        inprogressCard.append(cardTwo)
        doneCard.append(cardThree)

        const tasks = await response.json()

        tasks.forEach((task) => {

            const taskCard = document.createElement("div")

            taskCard.className = "task-card"

            const titleCard = document.createElement("h3")
            titleCard.textContent = task.title

            const descriptionCard = document.createElement("p")
            descriptionCard.textContent = task.description

            const categoryCard = document.createElement("p")
            categoryCard.textContent = task.category

            const timestampCard = document.createElement("p")
            timestampCard.textContent = task.timestamp

            const personCard = document.createElement("p")
            personCard.textContent = task.person

            const assignButton = document.createElement("button")
            assignButton.textContent = "Assign person"

            assignButton.addEventListener("click", () => {

                const nameInput = document.createElement("input")
                
                taskCard.append(nameInput)

                const confirmButton = document.createElement("button")
                confirmButton.textContent = "Confirm"

                taskCard.append(confirmButton)

                confirmButton.addEventListener("click", async () => {
                const person = nameInput.value

                if(!person.trim()) {
                    alert("You need to write a name!")
                    return
                }
                
                    
                    await fetch(`http://localhost:3000/tasks/${task.id}`, {
                        method: "PATCH",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            person: person,
                            status: "doing"
                        })
                    })
                    init()
                })
                

            })

                
            taskCard.append(
                titleCard,
                descriptionCard,
                categoryCard,
                timestampCard,
                personCard
                
            )

              if(task.status === "new") {

                todoCard.append(taskCard)

                taskCard.append(assignButton)
                
            }

            if(task.status === "doing") {

                inprogressCard.append(taskCard)

                const doneButton = document.createElement("button")
                doneButton.textContent = "Done"

                taskCard.append(doneButton)

                doneButton.addEventListener("click", async () => {

                    await fetch(`http://localhost:3000/tasks/${task.id}`, {
                        method: "PATCH",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            person: task.person,
                            status: "done"
                        })
                    })
                    init()

                })
            }

            if(task.status === "done") {

                doneCard.append(taskCard)

                const deleteButton = document.createElement("button")
                deleteButton.textContent = "Delete"
                taskCard.append(deleteButton)

                deleteButton.addEventListener("click", async () => {

                    await fetch(`http://localhost:3000/tasks/${task.id}`, {
                         method: "DELETE"
                    })
                    init()

                })
            }

        });
    

        return tasks
    }
    init()

    