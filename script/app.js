const phone = document.getElementById("userPhone")
const username = document.getElementById("userName")
const addBtn = document.getElementById("addBtn")
const editBtn = document.getElementById("editBtn")
const tableBody = document.getElementById("userTableBody")
const warnModal = document.querySelector(".warn-modal")
const closeBtn = document.querySelector(".fa-xmark")
let users = JSON.parse(localStorage.getItem('users')) || [];

function saveUsers() {
    localStorage.setItem("users", JSON.stringify(users))
}
editBtn.style.display = "none"
addBtn.style.display = "block"

// Userlar ro'yxatini dom orqali chizish
function renderUser() {
    let html = ""
    users.forEach((item, index) => {
        html += `<tr>
                            <td>${index + 1}</td>
                            <td><strong>${item.username}</strong></td>
                            <td>${item.phone}</td>
                            <td class="action-btns">
                                <button  class="edit-btn" onclick="getId(${index})"  ><i class="fas fa-edit"></i></button>
                                <button class="del-btn" onclick="deleteUser(${index})"><i class="fas fa-trash"></i></button>
                            </td>
                        </tr>`
    })
    tableBody.innerHTML = html

}
renderUser()


// formni tozalaydigan funksiya
function resetForm() {
    username.value = ""
    phone.value = ""
}
// User qo'shish
function addUser() {
    if (username.value !== "" && phone.value !== "") {
        let user = {
            id: users.length + 1,
            username: username.value,
            phone: phone.value
        }
        users.push(user)
        resetForm()
        renderUser()
        saveUsers()
    }
    else {
        warnModal.classList.add("active")
    }


}
// Userni o'chirish
function deleteUser(id) {
    users.splice(id, 1)
    renderUser()
    saveUsers()
}
addBtn.addEventListener("click", addUser)
closeBtn.addEventListener("click", function () {
    warnModal.classList.remove("active")
})

let fruits = ["Olma", "Anor", "Uzum", "Nok"]
fruits.splice(2, 2)
console.log(fruits)

let idx = null

function getId(id) {
    console.log(id)
    idx = id
    editBtn.style.display = "block"
    addBtn.style.display = "none"
    console.log(users)
    let user = users.find(item => item.id === id + 1)
    username.value = user?.username
    phone.value = user?.phone
}
function saveEdit() {
    let user = users[idx]
    user.username = username.value
    user.phone = phone.value
    renderUser()
    resetForm()
    editBtn.style.display = "none"
    addBtn.style.display = "block"
    saveUsers()
}