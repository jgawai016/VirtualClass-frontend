import { Outlet } from 'react-router-dom';
import CourseCard from '../Home/Main/CourseCard';
import '../../style/Home.css'

const Home = () => {

    return(
       <div className="home-container fade-in">

            <div className="frontpage">
                <div className="frontpage-content">
                    <h3>Start Your Learning Journey Today</h3>
                    <p>Join our virtual classroom and access live classes, study material and more.</p>
                    <button className="enroll-btn">Enroll Now</button>
                </div>
            </div>

            <div className="outlet-section">
                <Outlet />
            </div>

            <div className="course-section">
                <CourseCard />
            </div>

        </div>
    )
}

export default Home