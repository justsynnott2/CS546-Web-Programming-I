//You can add and export any helper functions you want here. If you aren't using any, then you can just leave this file as is.
let helperFunctions = {
    checkName(name){
        if(typeof name !== 'string') throw new Error("Names Must be Strings!");
        name = name.trim();
        if(name.length < 2 || name.length > 20) throw new Error("Names must be between 2-20 Characters Long!");
        if(!/^[A-Za-z]+$/.test(name)) throw new Error("Names Must Conist of Only Letters!");
        return name;
    },
    checkId(id){
        if(typeof id !== 'string') throw new Error("User Id Must be a String!");
        id = id.trim();
        if(id.length < 5 || id.length > 10) throw new Error("User Id Must be Between 5-10 Characters Long!");
        if(!/^[A-Za-z0-9]*$/.test(id)) throw new Error("Names Must Conist of Only Letters or Positive Whole Numbers!");
        return id;
    },
    checkPassword(password){
        if(typeof password !== 'string') throw new Error("Password Must be a String!");
        password = password.trim();
        if(password.length < 8) throw new Error("Password Must be at Least 8 Characters Long!")
        if(/ /.test(password)) throw new Error("Password Cannot Contain Spaces!");
        if(!/[A-Z]/.test(password)) throw new Error("Password Must Contain at Least One Uppercase Character!");
        if(!/\d/.test(password)) throw new Error("Password Must Contain at Least One Number!");
        if(!/[^A-Za-z0-9]/.test(password)) throw new Error("Password Must Contain at Least One Special Character!");
        return password;
    },
    checkQuote(quote){
        if(typeof quote !== 'string') throw new Error("Favorite Quote Must be a String!");
        quote = quote.trim();
        if(quote.length < 20 || quote.length > 255) throw new Error("Favorite Quote Must be Between 20-255 Characters Long!");
        return quote;
    },
    checkTheme(theme){
        if(typeof theme !== 'object') throw new Error("Theme Preference Must be an Object!");
        if(Object.keys(theme).length != 2) throw new Error("Theme Preference Must Only Contain Two Properties!");
        if(!(Object.hasOwn(theme, "backgroundColor") && Object.hasOwn(theme, "fontColor"))) throw new Error("Theme Preference Must Contain Properties 'backgroundColor' and 'fontColor'!");
        if(!/^#[0-9A-Fa-f]{6}$/.test(theme.backgroundColor)) throw new Error("Background Color Must be a Valid Hex Color Code!");
        if(!/^#[0-9A-Fa-f]{6}$/.test(theme.fontColor)) throw new Error("Font Color Must be a Valid Hex Color Code!");
        if(theme.backgroundColor === theme.fontColor) throw new Error("Background Color and Font Color Cannot be the Same!");
        return theme;
    },
    checkRole(role){
        if(typeof role !== 'string') throw new Error("Role Must Be a String!");
        role = role.trim().toLowerCase();
        if(role !== "superuser" && role !== "user") throw new Error("Role Must Either be 'superuser' or 'user'!");
        return role;
    },
    formatDate(){
        const currentDate = new Date();
        let date = "";
        if(currentDate.getMonth() < 9)
            date += "0";
        date += (currentDate.getMonth()+1) + "/";
        if(currentDate.getDate() < 10)
            date += "0";
        date += currentDate.getDate() + "/" + currentDate.getFullYear();
        return date;
    },
    formatTime(){
        const currentDate = new Date();
        let time = "";
        const currentHour = currentDate.getHours();
        if(currentHour == 0 )
            time += "12:";
        else{
            if(currentHour < 10)
                time += "0" + currentHour + ":";
            else if(currentHour < 13)
                time += currentHour + ":";
            else if(currentHour < 22)
                time += "0" + (currentHour - 12) + ":";
            else time += (currentHour - 12) + ":";
        }
        if(currentDate.getMinutes() < 10)
            time += "0";
        time += currentDate.getMinutes();
        if(currentHour < 12)
            time += "AM";
        else time += "PM";
        return time;
    }
};

export default helperFunctions;
