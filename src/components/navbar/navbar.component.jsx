import React, { useContext, useEffect } from 'react';
import './navbar.style.scss';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { fetchCateredNews } from '../../features/cateredNewsSlice';
import { UserContext } from '../../context/user-context';

function Navbar() {
    const navigate = useNavigate();

    const dispatch = useDispatch();

    const location = useLocation();

    const { currentUser, userDoc } = useContext(UserContext);

    const goToNewsPage = () => {
        navigate('/news');
    }

    const goToBookmarks = () => {
        navigate('/account/bookmarks');
    }

    const goToCategoryPage = (searchString) => {
        navigate(`/news/${searchString}`);
    }

    useEffect(() => {
        const topicsBar = document.getElementById('topics-bar');

        currentUser && topicsBar.childNodes.forEach((node, index) => {
            if(index > 0) {
                const category = node.getAttribute('data-category');
                if (category) {
                    dispatch(fetchCateredNews(category));
                }
            }
        });
    }, [dispatch, currentUser]);

    return (
        <div className='navbar-container'>
            <nav className='navbar'>
                <Link 
                    to='/' 
                    className='nav-link' 
                >
                    <h1 className='nav-title'><span className='title-briefs'>Briefs</span> <span className='title-now'>Now</span></h1>
                </Link>

                {currentUser && <ul className="nav-links-container">
                    <li>
                        <Link 
                            to='/account/bookmarks' 
                            className='nav-link' 
                        >
                            🔖 Bookmarks
                        </Link>
                    </li>

                    <li>
                        <Link 
                            to='/account' 
                            className='nav-link user-link' 
                        >
                            <img src={userDoc?.photoURL} alt={userDoc?.displayName} />
                            <span>{userDoc?.username}</span>
                        </Link>
                    </li>
                </ul>}
            </nav>

            {currentUser && <div className="topics-bar" id='topics-bar'>
                <span className={`topic${location.pathname === '/account/bookmarks' ? ' active' : ''}`} onClick={goToBookmarks} data-category="Bookmarks">🔖 Bookmarks</span>
                <span className={`topic${location.pathname === '/news' ? ' active' : ''}`} onClick={goToNewsPage} data-category="General">📰 All News</span>
                <span className={`topic${location.pathname.split('/news/')[1] === 'Technology' ? ' active' : ''}`} onClick={() => goToCategoryPage('Technology')} data-category="Technology">💻 Technology</span>
                <span className={`topic${location.pathname.split('/news/')[1] === 'Business' ? ' active' : ''}`} onClick={() => goToCategoryPage('Business')} data-category="Business">📈 Business</span>
                <span className={`topic${location.pathname.split('/news/')[1] === 'Sports' ? ' active' : ''}`} onClick={() => goToCategoryPage('Sports')} data-category="Sports">⚽ Sports</span>
                <span className={`topic${location.pathname.split('/news/')[1] === 'Entertainment' ? ' active' : ''}`} onClick={() => goToCategoryPage('Entertainment')} data-category="Entertainment">🎬 Entertainment</span>
                <span className={`topic${location.pathname.split('/news/')[1] === 'Science' ? ' active' : ''}`} onClick={() => goToCategoryPage('Science')} data-category="Science">🔬 Science</span>
                <span className={`topic${location.pathname.split('/news/')[1] === 'Health' ? ' active' : ''}`} onClick={() => goToCategoryPage('Health')} data-category="Health">🏥 Health</span>
            </div>}
        </div>
    )
}

export default Navbar;
