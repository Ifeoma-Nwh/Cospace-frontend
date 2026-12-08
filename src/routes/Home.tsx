import CoworkList from "../components/coworks/CoworkList";
import homeImage from "../assets/images/home-img.jpg";
// import RegisterForm from "../components/auth/RegisterForm";
// import Modal from "../components/modal/Modal";

export default function Home() {
  return (
    <>
      <section>
        <div className="pt-20">
          <div className="border-b border-clr-dark-100 pb-10">
            <span className="font-headline text-8xl text-clr-dark-100">
              Work from Anywhere
            </span>
          </div>
          <div className="py-6">
            <p className="text-clr-dark-50 text-lg">
              Collaborate with your team from anywhere. Remote work has never
              been easier with our platform. Find the perfect coworking space
              for your needs and get to work. Whether you're looking for a quiet
              place to focus or a vibrant community to connect with, we've got
              you covered. Our platform makes it easy to find and book coworking
              spaces that fit your lifestyle.
            </p>
          </div>
        </div>
        <div className="">
          <img src={homeImage} alt="home image" className="" />
        </div>
      </section>
      <section className="my-20">
        <h1 className="text-7xl text-right pb-10 border-b border-clr-dark-100">
          Coworking spaces
        </h1>
        <p className="text-clr-dark-50 pt-20">
          Choose from a wide range of coworking spaces, all designed to suit
          your needs. Whether you are looking for a private office, a shared
          workspace or just a spot to plug in your laptop, we've got you
          covered.
        </p>
        <div className="py-10">
          <CoworkList cityLimit={5} coworkLimit={5} />
        </div>
      </section>
      <section className="my-20">
        <h1 className="text-7xl text-right pb-10 border-b border-clr-dark-100">
          Upcoming events
        </h1>
        <p className="text-clr-dark-50 pt-20">
          Stay up to date with the latest events happening in your favorite
          coworking spaces. Whether it's a conference, a workshop, or a social
          gathering, we've got you covered.
        </p>
        <div className="py-10">
          <CoworkList cityLimit={5} coworkLimit={5} />
        </div>
      </section>
      <section className="my-20">
        <h1 className="text-7xl text-right pb-10 border-b border-clr-dark-100">
          Users reviews
        </h1>
        <div className="pt-20">
          <CoworkList cityLimit={5} coworkLimit={5} />
        </div>
      </section>
    </>
  );
}
