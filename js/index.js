const peopleData = [
    {
        id: 1,
        name: "Chinmoy Podder",
        age: 26,
        occupation: "Web Developer",
        contact: {
            phone_num: "+8801712345678",
            email: "chinmoy@example.com",
        },
        address: {
            street: "12/A Green Road",
            city: "Dhaka",
            state: "Dhaka",
            zip: "1205",
        },
        social: {
            twitter: "@chinmoy_dev",
        },
        hobbies: ["coding", "hiking", "photography"],
    },

    {
        id: 2,
        name: "Rahim Ahmed",
        age: 29,
        occupation: "Software Engineer",
        contact: {
            phone_num: "+8801812345678",
            email: "rahim@example.com",
        },
        address: {
            street: "45 Lake View",
            city: "Chittagong",
            state: "Chittagong",
            zip: "4000",
        },
        social: {
            twitter: "@rahim_codes",
        },
    },

    {
        id: 3,
        name: "Nusrat Jahan",
        age: 24,
        occupation: "UI/UX Designer",
        contact: {
            phone_num: "+8801912345678",
            email: "nusrat@example.com",
        },
        social: {
            twitter: "@nusrat_designs",
        },
        hobbies: ["coding", "hiking", "photography"],
    },

    {
        id: 4,
        name: "Tanvir Hasan",
        age: 31,
        occupation: "Product Manager",
        contact: {
            phone_num: "+8801612345678",
            email: "tanvir@example.com",
        },
        address: {
            street: "22 Station Road",
            city: "Rajshahi",
            state: "Rajshahi",
            zip: "6000",
        },
        hobbies: ["coding", "hiking", "photography"],
    }
];

const peopleList = document.getElementById("people-list");
const personInfo = document.getElementById("person-info");


const renderPeopleList = (people) => {
    people.map((person) => {
        const li = document.createElement("li");
        li.classList.add("flex", "cursor-pointer", "text-slate-50", "p-2", "btn", "btn-error");
        li.textContent = person.name;

        li.addEventListener("click", () => {
            handlePersonClick(person.id)
        })

        peopleList.appendChild(li);
    })
};


const displayPersonInfo = (person) => {
    // console.log(person);
    personInfo.classList.remove("hidden");
    document.getElementById("no-selection").classList.add("hidden");
    personInfo.innerHTML = `
    
    <h2 class="text-2xl font-bold mb-2">${person.name}</h2>
    <p>City: ${person?.address?.city || "N/A"}</p>
    <p>Occupation: ${person?.occupation || "N/A"}</p>
    <p>Hobbies: ${person?.hobbies?.map((hobby)=>hobby) || "Person ekta fukuchi"}</p>
    `
}


const handlePersonClick = (id) => {
    const person = peopleData.find((p) => p.id == id);
    displayPersonInfo(person);
}



renderPeopleList(peopleData);