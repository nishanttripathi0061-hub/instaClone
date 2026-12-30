import balloon from "../assets/balloon.svg";
import beach from "../assets/beach.svg";
import city from "../assets/city.svg";
import coffee from "../assets/coffee.svg";
import flowers from "../assets/flowers.svg";
import mountain from "../assets/mountain.svg";
import sunset from "../assets/sunset.svg";

const stories = [sunset, coffee, city, flowers, beach];

// Only decoration, so screen readers skip it (aria-hidden)
const PhonePreview = () => {
  return (
    <div className="phone" aria-hidden="true">
      <div className="phone-screen">
        <div className="phone-stories">
          {stories.map((story) => (
            <img key={story} src={story} alt="" />
          ))}
        </div>

        <div className="phone-user">
          <img src={balloon} alt="" />
          <span>priya</span>
        </div>

        <img className="phone-post" src={mountain} alt="" />

        <div className="phone-icons">
          <svg className="liked" viewBox="0 0 24 24">
            <path d="M12 21C-3 12 2 3 7.5 3 10 3 11.5 5 12 6c.5-1 2-3 4.5-3C22 3 27 12 12 21z" />
          </svg>
          <svg viewBox="0 0 24 24">
            <path d="M12 3a9 9 0 1 1-4.5 16.8L3 21l1.2-4.5A9 9 0 0 1 12 3z" />
          </svg>
          <svg viewBox="0 0 24 24">
            <path d="M2 4l20-1-9 18-3-9z" />
          </svg>
        </div>

        <p className="phone-caption">
          <b>1,204 likes</b>
          <br />
          <b>priya</b> Reached the top before breakfast
        </p>
      </div>

      <div className="phone-likes">
        <svg viewBox="0 0 24 24">
          <path d="M12 21C-3 12 2 3 7.5 3 10 3 11.5 5 12 6c.5-1 2-3 4.5-3C22 3 27 12 12 21z" />
        </svg>
        24
      </div>
    </div>
  );
};

export default PhonePreview;
