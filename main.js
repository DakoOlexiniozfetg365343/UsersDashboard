let state = {
    users : [],
    isLoading : false,
    error : null,
    filter : "all",
}

const app = document.getElementById("app");
const allBtn = document.getElementById("allBtn");
const adultBtn = document.getElementById("adultBtn");

const nameInput = document.getElementById("nameInput");
const ageinput = document.getElementById("ageInput");
const addBtn = document.getElementById("addBtn");


addBtn.addEventListener("click",() => {
    const name = nameInput.value;
    const age = Number(ageinput.value);

    setState({ 
     users: [...state.users, { id: Date.now(), name, age }] 
    });
})

allBtn.addEventListener("click", () => setState({ filter: "all" }));
adultBtn.addEventListener("click", () => setState({ filter: "adult" }));


function render() {
  if (state.isLoading) {
    app.innerHTML = "<p>Loading...</p>";
    return;
  }

  if (state.error) {
    app.innerHTML = `<p style="color:red">${state.error}</p>`;
    return;
  }
  if(state.users.length == 0){
    app.innerHTML = "<p>No users</p>";
    return
  }

  let filteredUsers = state.users;
    
  if(state.filter == "adult"){
    filteredUsers = state.users.filter(user => user.age >= 18);
  }

  const usersHTML = filteredUsers.map(user => `<p>
    ${user.name} (${user.age})
    <button class="deleteBtn" data-id="${user.id}">Delete</button>
      </p>`).join("");
  app.innerHTML = usersHTML;

  document.querySelectorAll(".deleteBtn").forEach(btn => {
    btn.addEventListener("click",() => {
        const id = Number(btn.dataset.id);
        setState({users: state.users.filter(user => user.id != id)});
    });
});
}





function setState(newState) {
  state = {
    ...state,
    ...newState
  };

  render();
}
