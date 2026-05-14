class User {
    constructor(firstname, lastname, email, profilepicture, providerData = null) {
        this.firstname = firstname;
        this.lastname = lastname;
        this.email = email || providerData?.[0]?.email || null;
        this.profilepicture = profilepicture;
    }

    saveUser() {
        let currentUser = {
            firstname: this.firstname,
            lastname: this.lastname,
            email: this.email,
            profilepicture: this.profilepicture
        };

        localStorage.setItem("user", JSON.stringify(currentUser));
    }

    logoutUser() {
        localStorage.removeItem("user");
        localStorage.removeItem("cart");
        localStorage.removeItem("orders");
        localStorage.removeItem("userId");
    }
}

export default User;
