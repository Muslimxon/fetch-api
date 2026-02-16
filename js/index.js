const usersContainer = document.getElementById("users");

fetch("https://fakestoreapi.com/users")
  .then(res => res.json())
  .then(data => {
    data.slice(0, 4).forEach(item => {
      let card = document.createElement('div');
      card.classList = 'w-[200px]  h-[250px] border rounded-[25px]'
      card.innerHTML = `
      <h1 class="text-2xl text-center italic ">${item.username}</h1>
      <img width="100" height="100" class="ml-[50px]" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7x7RFFT8-4WY26mVJxhk5lvmoTIhb_0NzAQ&s">
      <div class="mt-[0px]">
      <p >📝${item.password}</p>
      <p>📧${item.email}</p>
      <p class="text-sm mb-1">
      📍 ${item.address.city}
    </p>
    <p class="text-sm">
    📱 ${item.phone}
  </p></div>`
      
      console.log(data);
      usersContainer.appendChild(card)
        
    });
    
  });