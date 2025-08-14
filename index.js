import { registerRootComponent } from 'expo';
import { configureStore } from '@reduxjs/toolkit';
import App from './App';

import loginreducer from './redux/LoginSlice';
import uploadpostreducer from './redux/uploadpostslice';
import { Provider } from 'react-redux';
import updatelikereducer from './redux/Updatelikeslice';
import logidreducer from './redux/fetchlogid'
import fetchdetailsreducer from './redux/userdetailsslice';
import commentreducer from './redux/Commentslice';
import fetchpostsreducer from './redux/fetchposts';
import uploadcertificatereducer, { uploadcertificate } from './redux/Uploadcertificate';
import deleteselectedrecordreducer from './redux/deleteprofiledata';
import uploadedducationreducer from './redux/uploadeducations';
import uploadskillsreducer from './redux/Uploadskills';
import uploaddefaultresumereducer from './redux/Uploadresume';
import fetchresumeslicereducer from './redux/fetchresume';
import fetchallusersreducer from './redux/fetchallusercompanies';
import fetchcompanyreducer from './redux/fetchcompany';
import checkfollowreducer from './redux/checkfollowstatus';
import followunfollowreducer from './redux/Followunfollow';
import followcountdatareducer from './redux/followercountdata';
import fetchjobsreducer from './redux/fetchjobs';
import applyjobreducer from './redux/Applyjob';
import fetchmessagingusersreducer from './redux/Messagingusers';
import messagesreducer from './redux/messages';
import communityreducer from './redux/Community';
import registerreducer from './redux/register';


const store=configureStore({
    reducer:{
        fetchpost:fetchpostsreducer,
        login:loginreducer,
        uploadpost:uploadpostreducer,
        updatelike:updatelikereducer,
        logid:logidreducer,
        userdetails:fetchdetailsreducer,
        comment:commentreducer,
        uploadcertificate:uploadcertificatereducer,
        deleteselectedrecord:deleteselectedrecordreducer,
        uploadducation:uploadedducationreducer,
        uploadexperience:uploadedducationreducer,
        uploadskills:uploadskillsreducer,
        uploaddefaultresume:uploaddefaultresumereducer,
        fetchresume:fetchresumeslicereducer,
        fetchallusers:fetchallusersreducer,
        fetchcompany:fetchcompanyreducer,
        checkfollow:checkfollowreducer,
        followunfollow:followunfollowreducer,
        followcountdata:followcountdatareducer,
        fetchjobs:fetchjobsreducer,
        applyjob:applyjobreducer,
        fetchmessagingusers:fetchmessagingusersreducer,
        messages:messagesreducer,
        community:communityreducer,
        register:registerreducer
    }
})

const Myapp=()=>{
    return(
     <Provider store={store}>
     <App/>
     </Provider>
    )
}
// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(Myapp);
