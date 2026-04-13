let reservations = JSON.parse(localStorage.getItem("reservations")) || []

function reserve(){
  const name = document.getElementById("name").value
  const count = document.getElementById("count").value

  if (name === "" ){
    alert("名前を入力してください")
    return
  }

  if(count == 0){
    alert("枚数を入力してください")
    return
  }

  reservations.push({ name: name, count: count })

  localStorage.setItem("reservations", JSON.stringify(reservations))

  render()

  document.getElementById("name").value = ""
  document.getElementById("count").value = ""
}

function render(){
  const result = document.getElementById("result")
  result.innerHTML = ""

  const template = document.getElementById("card-template")

  reservations.forEach((item, index) => {
    const clone = template.content.cloneNode(true)

    clone.querySelector(".name").textContent = item.name
    clone.querySelector(".count").textContent = item.count

    clone.querySelector(".delete-btn").onclick = () => removeItem(index)

    result.appendChild(clone)
  })
}

function removeItem(i) {
    reservations.splice(i, 1)

    localStorage.setItem("reservations", JSON.stringify(reservations))
    render()
}
render()