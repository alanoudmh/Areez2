import "./TagButtonStyle.css";
import TagButton from "./TagButton";


export default function SideMenue ({title}) {
    const categories= [
      {
        uniqueID: 1,
        title: "للتواصل",
        c: (
          <div>
            <span>📞</span>
          </div>
        ),
      },

      {
        uniqueID: 2,
        title: "المـدونة",
        c: (
            <div>
            <img 
              style={{ width: "15px" }} 
              src="https://w1.pngwing.com/pngs/608/713/png-transparent-social-media-icons-blog-blogger-project-blog-socialengine-comparison-of-free-blog-hosting-services-text-black-and-white.png"
              alt=""
            />
          </div>
        ),
      },

      {
        uniqueID: 3,
        title: "الأكثر طلبًا",
        c: (
          <div>
            <span>🔥</span>
          </div>
        ),
      },
    ];
  
    const categoriesList = categories.map((cat) => {
      return (
        <TagButton key={cat.uniqueID} title={cat.title}>
          {cat.c}
        </TagButton>
      ); 
    });
  
    return (
      <div style={{ margin: "50px", border: "solid lightblue 5px" }}>
        {categoriesList}
  
        {/*
          <TagButton title='للتواصل'>
            <div>
              <span>📞</span>
            </div>
          </TagButton>
  
          <TagButton title='المدونة'>
            <div>
              <img 
                style={{ width: "25px" }} 
                src="https://w1.pngwing.com/pngs/608/713/png-transparent-social-media-icons-blog-blogger-project-blog-socialengine-comparison-of-free-blog-hosting-services-text-black-and-white.png"
              />
            </div>
          </TagButton>
  
          <TagButton title='الأكثر طلبًا'/>
        */}
      </div>
    );
  }
  