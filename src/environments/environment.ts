export const environment = {
     //API_USER_URL: 'http://localhost:3001/users',
     //API_AUTH_URL: 'http://localhost:3001/auth/'
     API_AUTH_URL: '/ums-angular-app/auth/',
     API_USER_URL: '/ums-angular-app/db.json'
};
//Sostituisco il link con quello dell'indirizzo pubblico del tuo backend NestJS. su AWS vedi Elastic Beanstalk-EC2 - Environment overview
//Domain: nestjsapp.eu-west-r.elasticbeanstalk.com ESEMPIO
//API_USER_URL: 'nestjsapp.eu-west-r.elasticbeanstalk.com/users',
//API_AUTH_URL: 'nestjsapp.eu-west-r.elasticbeanstalk.com/auth/'

//MEGLIO ANCORA CON PROTOCOLLO DINAMICO:  window.location.protocol + '//nestjsapp.eu-west-3.elasticbeanstalk.com/auth/
