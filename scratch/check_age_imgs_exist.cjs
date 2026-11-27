const fs = require('fs');

['brain_age_infant.png', 'brain_age_child.png', 'brain_age_youth.png', 'brain_age_adult.png', 'brain_age_senior.png'].forEach(f => {
  const p = 'public/images/riaura/' + f;
  console.log(f, 'exists:', fs.existsSync(p), fs.existsSync(p) ? fs.statSync(p).size : 0);
});
