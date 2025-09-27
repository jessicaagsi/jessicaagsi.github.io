function updateWelcomeMessage() {
    const name = "Jessica";
    const welcomeMessage = document.getElementById('welcomeMessage');
    welcomeMessage.textContent = `Hi ${name}, Welcome To Website`;
}
updateWelcomeMessage();

document.getElementById("messageForm").addEventListener("submit", function(e) {
  e.preventDefault(); 

  let name = document.querySelector("input[name='name']").value.trim();
  let date = document.querySelector("input[name='date']").value;
  let gender = document.querySelector("input[name='gender']:checked");
  let pesan = document.querySelector("textarea[name='pesan']").value.trim();

  if (!name || !date || !gender || !pesan) {
    alert("Semua field wajib diisi!");
    return;
  }

  document.getElementById("outName").innerText = "Nama: " + name;
  document.getElementById("outDate").innerText = "Tanggal Lahir: " + date;
  document.getElementById("outGender").innerText = "Jenis Kelamin: " + gender.value;
  document.getElementById("outPesan").innerText = "Pesan: " + pesan;
});
