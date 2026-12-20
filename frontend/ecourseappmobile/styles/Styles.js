import { StyleSheet } from "react-native";


export default StyleSheet.create({
    subject: {
        fontSize:30,
        color:'red'
    },
    container: {
        flex:1,
        alignItems:'center',
        justifyContent:'center'
    },
    row: {
        flexWrap:'wrap',
        flexDirection:'row',
    },
    margin5: {
        margin:5,
    },
    boxImage:{
        width:100,
        height:100,
        borderRadius:50,
    },
    boxCourses:{
        borderColor: 'black',
        borderWidth:2,
        borderStyle:'solid',
        borderRadius:10,
        marginTop:5,
        padding:10,
    },
});