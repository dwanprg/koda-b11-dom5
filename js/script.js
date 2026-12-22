const title = document.createElement("h1")
title.textContent = "Music Playlist"
const info = document.createElement("p")
const list = document.createElement("ul")
const paging = document.createElement("div")

document.body.append(title, info, list, paging)

const data = [
  "Tulus - Monokrom",
  "Tulus - Sepatu",
  "Tulus - Hati-Hati di Jalan",
  "Tulus - Pamit",
  "Mahalini - Sial",
  "Mahalini - Melawan Restu",
  "Mahalini - Bohongi Hati",
  "Mahalini - Kisah Sempurna",
  "Mahalini - Sisa Rasa",
  "Rizky Febian - Kesempurnaan Cinta",
  "Rizky Febian - Cuek",
  "Rizky Febian - Hingga Tua Bersama",
  "Rizky Febian - Penantian Berharga",
  "Rizky Febian - Cukup Tau",
  "Bernadya - Satu Bulan",
  "Bernadya - Kata Mereka Ini Berlebihan",
  "Bernadya - Apa Mungkin",
  "Bernadya - Untungnya, Hidup Harus Tetap Berjalan",
  "Bernadya - Lama-Lama",
  "Nadin Amizah - Bertaut",
  "Nadin Amizah - Sorai",
  "Nadin Amizah - Rumpang",
  "Nadin Amizah - Rayuan Perempuan Gila",
  "Nadin Amizah - Taruh",
  "Tulus - Ruang Sendiri"
]

const pPage = 5

const url = new URL(window.location.href)
const keyword = url.searchParams.get("search") || ""
const page = Number(url.searchParams.get("page")) || 1

const filtered = data.filter(item => !keyword || item.toLowerCase().split(" - ").some(part => part === keyword.toLowerCase()))

const tPage = Math.ceil(filtered.length / pPage)
const start = (page - 1) * pPage
const pItems = filtered.slice(start, start + pPage)

if (filtered.length === 0) {
  info.textContent = `Page: 0 of 0 (Total 0 songs)`
  const li = document.createElement("li")
  li.textContent = `No results found for "${keyword}".`
  li.classList.add("empty")
  list.appendChild(li)
} else if (page < 1 || page > tPage) {
  info.textContent = `Page: ${page} of ${tPage} (Total ${filtered.length} songs)`
  const li = document.createElement("li")
  li.textContent = `Page ${page} is not available. Maximum page is ${tPage}.`
  li.classList.add("empty")
  list.appendChild(li)
} else {
  info.textContent = `Page: ${page} of ${tPage} (Total ${filtered.length} songs)`

  pItems.forEach((item, index) => {
    const li = document.createElement("li")
    li.textContent = `${start + index + 1}. ${item}`
    list.appendChild(li)
  })
}

for (let x = 1; x <= tPage; x++) {
  const link = document.createElement("a")
  link.textContent = x

  url.searchParams.set("page", x)
  link.setAttribute("href", url.toString())

  if (x === page) link.classList.add("active")
  paging.appendChild(link)
}
