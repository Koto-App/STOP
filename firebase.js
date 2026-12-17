// Публичная конфигурация Firebase. Доступ защищается Security Rules.
// После создания администратора вставьте его UID сюда И в database.rules.json.
const ADMIN_UID = "XwhIZU7DLGYGHd2S21e9lx91a0z1";
const firebaseConfig={apiKey:"AIzaSyCrc3UqBJGHzvMVP2DYXicX438I1eNIejM",authDomain:"zenru-25ea0.firebaseapp.com",projectId:"zenru-25ea0",storageBucket:"zenru-25ea0.firebasestorage.app",messagingSenderId:"103029175686",appId:"1:103029175686:web:4f6fa2a6b2936f08ee2807",measurementId:"G-RS1P6NWNMY",databaseURL:"https://zenru-25ea0-default-rtdb.europe-west1.firebasedatabase.app/"};if(!firebase.apps.length)firebase.initializeApp(firebaseConfig);const auth=firebase.auth();const db=firebase.database();
