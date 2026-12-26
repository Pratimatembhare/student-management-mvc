export const homePage = (req, res) => {

    res.render("home", {
        title: "Hello Pratima",
        message: "This is first server page"
    });

};