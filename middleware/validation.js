const { error } = require("console");

module.exports = { 
    validateCategoryCreate: (req, res, next) => {
    const {name} = req.body;
    const errors=[];
    if(!name || typeof name !== 'string' || name.trim().length < 2) {
        error.push("Nama wajib minimal 2 karakter");
    }
    if(error.length) return res.status(400).json({errors});
    next();
}, 
    validateCategoryUpdate: (req, res, next) => {
    const {name} = req.body;
    const errors=[];
    if(!name || undefined && (typeof name !== 'string' || name.trim().length < 2)) {
        error.push("Jiks disrtakan, nama wajib minimal 2 karakter");
    }
    if(error.length) return res.status(400).json({errors});
    next();
},
    validateMovieCreate : (req, res, next) => {
        const {title, year} =  req.body;
        const errors = [];
        if(!title || typeof title !== 'string' || title.trim().length < 1) {
            errors.push('title wajib diisi')
        }
        if(year !== undefined && (Number.isInteger(year) || year < 1800 || year > 3000)) {
            errors.push('year harus integer dan valid');
        }
        if(error.length) return res.status(400).json({errors});
        next();
},
    validateMovieUpdate : (req, res, next) => {
        const {title, year} =  req.body;
        const errors = [];
        if(title !== undefined && (!title || typeof title !== 'string' || title.trim().length < 1)) {
            errors.push('Jika disertakan, title tidak boleh kosong!')
        }
        if(year !== undefined && (Number.isInteger(year) || year < 1800 || year > 3000)) {
            errors.push('Jika disertakan, year harus integer dan valid');
        }
        if(error.length) return res.status(400).json({errors});
        next();
}
}