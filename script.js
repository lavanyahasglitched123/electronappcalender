function updatecalendar(){
    const now = new Date();
    const day = now.getDay();
    const date = now.getDate();
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const monthNames = ["January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"];
    const month = monthNames[now.getMonth()];
    const year = now.getFullYear();
    document.getElementById("date").textContent = date;
    document.getElementById("day").textContent = days[day];
    document.getElementById("month").textContent = month;
    document.getElementById("year").textContent = year;
}
updatecalendar();