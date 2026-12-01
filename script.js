const awards = [
  {year:2025, level:'首獎', title:'島嶼日常：地方創生提案競賽', competition:'2025 青年地方創意行動計畫', student:'林予安、陳品妤', category:'地方創生', color:'gold'},
  {year:2025, level:'金獎', title:'拾光計畫・老市場聲音地圖', competition:'第 14 屆新世代設計展｜互動體驗組', student:'黃子庭、吳以晴', category:'數位策展', color:'gold'},
  {year:2025, level:'特別獎', title:'一張桌子的共好練習', competition:'永續生活創意提案大賽', student:'張書瑜', category:'永續設計', color:'special'},
  {year:2024, level:'銀獎', title:'巷仔內：城市記憶採集所', competition:'全國大專院校文化創意競賽', student:'周柏廷、林予安', category:'文化研究', color:'silver'},
  {year:2024, level:'首獎', title:'海廢再製・潮汐小物誌', competition:'青年設計節｜社會設計組', student:'陳品妤、蔡佳蓉', category:'社會設計', color:'gold'},
  {year:2024, level:'入選', title:'市場裡的第二人生', competition:'臺灣地方文化館創意提案徵選', student:'李昀潔、張書瑜', category:'地方創生', color:''},
  {year:2023, level:'金獎', title:'記憶交換所：阿公阿嬤的物件故事', competition:'放視大賞｜跨域創作組', student:'吳以晴、周柏廷', category:'品牌企劃', color:'gold'},
  {year:2023, level:'特別獎', title:'讓老屋重新成為日常', competition:'全國校園社會創新提案競賽', student:'王思涵、蔡佳蓉', category:'文化保存', color:'special'},
  {year:2022, level:'銀獎', title:'島語：一座島的節氣餐桌', competition:'全國大專院校文化創意競賽', student:'林予安、李昀潔', category:'策展企劃', color:'silver'},
  {year:2022, level:'入選', title:'巷口有光・夜間街區散步', competition:'青春設計節｜視覺傳達組', student:'張書瑜', category:'視覺設計', color:''},
  {year:2021, level:'首獎', title:'共好商店：社區小店品牌再造', competition:'青年地方創意行動計畫', student:'黃子庭、王思涵', category:'品牌企劃', color:'gold'},
  {year:2021, level:'銀獎', title:'說書的人：地方故事採集誌', competition:'全國學生創意企劃競賽', student:'陳品妤', category:'文化研究', color:'silver'}
];

const grid = document.querySelector('#honor-grid');
const searchInput = document.querySelector('#search-input');
const yearFilter = document.querySelector('#year-filter');
const levelFilter = document.querySelector('#level-filter');
const count = document.querySelector('#results-count');
const empty = document.querySelector('#empty-state');

for (const year of [...new Set(awards.map((award) => award.year))].sort((a, b) => b - a)) {
  const option = document.createElement('option');
  option.value = String(year);
  option.textContent = `${year} 年`;
  yearFilter.append(option);
}

function renderAwards() {
  const keyword = searchInput.value.trim().toLocaleLowerCase();
  const selectedYear = yearFilter.value;
  const selectedLevel = levelFilter.value;
  const filtered = awards.filter((award) => {
    const searchable = `${award.title} ${award.competition} ${award.student} ${award.category} ${award.level} ${award.year}`.toLocaleLowerCase();
    return (!keyword || searchable.includes(keyword))
      && (selectedYear === 'all' || String(award.year) === selectedYear)
      && (selectedLevel === 'all' || award.level === selectedLevel);
  });

  grid.innerHTML = filtered.map((award) => `
    <article class="honor-card">
      <div class="honor-card-top"><span class="award-badge ${award.color}">${award.level}</span><span class="honor-year">${award.year}</span></div>
      <h3>${award.title}</h3><p class="competition">${award.competition}</p>
      <div class="honor-card-bottom"><span class="honor-student">${award.student}</span><span class="honor-category">${award.category}</span></div>
    </article>`).join('');

  count.textContent = `找到 ${filtered.length} 筆得獎紀錄`;
  empty.hidden = filtered.length > 0;
  grid.hidden = filtered.length === 0;
}

searchInput.addEventListener('input', renderAwards);
yearFilter.addEventListener('change', renderAwards);
levelFilter.addEventListener('change', renderAwards);
document.querySelector('#reset-search').addEventListener('click', () => {
  searchInput.value = '';
  yearFilter.value = 'all';
  levelFilter.value = 'all';
  renderAwards();
  searchInput.focus();
});
document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === 'Escape' && document.activeElement === searchInput) searchInput.blur();
});

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? '關閉選單' : '開啟選單');
});
nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', '開啟選單');
  }
});

renderAwards();
