function About() {
  return (
    <div className="page">
      <h1 className="page-title">About</h1>
      <p className="about-text">
        This mini eCommerce application demonstrates React routing, Context API,
        and basic cart management using the FakeStore API.
      </p>
      <p className="about-text">
        Products are loaded from an open test API that provides sample items
        such as clothing, electronics, and jewelry. Cart data is stored in
        localStorage so that your selections stay available after refreshing
        the page.
      </p>
    </div>
  )
}

export default About

