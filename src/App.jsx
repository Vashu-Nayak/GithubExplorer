import React,{useState, useEffect} from 'react'
import SearchBar from './components/SearchBar'


const App = () => {

  const [selectedUser, setSelectedUser] = useState(null)
  const [darkMode, setDarkMode]=useState(()=>
    localStorage.getItem('theme')=== 'dark'
  )

  useEffect(()=>{
    document.body.className=darkMode ? 'dark-theme' : 'light-theme'
    localStorage.setItem('theme', darkMode ? 'dark' : 'light')
  },[darkMode])

  const [bookmarks, setBookmarks] = useState(() => {
  const saved = localStorage.getItem('gh-bookmarks');
  return saved ? JSON.parse(saved) : [];
});

useEffect(() => {
  localStorage.setItem('gh-bookmarks', JSON.stringify(bookmarks));
}, [bookmarks]);

const toggleBookmark = (repo) => {
  setBookmarks(prev => 
    prev.find(b => b.id === repo.id) 
      ? prev.filter(b => b.id !== repo.id) 
      : [...prev, repo]
  );
};

  return (
    <div>
      <header>
        <h1>GitHub Explorer</h1>
        <button onClick={()=> setDarkMode(!darkMode)}>
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
      </header>

      <main>
        <SearchBar />
      </main>
    </div>
  )
}

export default App