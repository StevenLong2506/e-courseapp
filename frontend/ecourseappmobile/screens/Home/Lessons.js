import { FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import Styles from "../../styles/Styles";
import { useEffect, useState } from "react";
import Apis, { endpoints } from "../../config/Apis";
import MySpinner from "../../components/MySpinner";
import { List } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";

const Lessons = ({route}) => {
    const courseId = route.params?.courseId;
    const [loading, setLoading] = useState(false);
    const [lessons, setLessons] = useState(null);
    const nav = useNavigation();
    const loadLessons = async () => {
        try{
            setLoading(true);
            const res = await Apis.get(endpoints['lessons'](courseId))
            console.info(res.data);
            setLessons(res.data);
        }
        catch(ex){
            console.error(ex);
        }
        finally{
            setLoading(false);
        }
    }

    useEffect(() => {
        loadLessons();
    },[courseId])

    return (
        <View style={[Styles.container, Styles.padding]}>
            <FlatList style={Styles.padding} 
            ListEmptyComponent={loading ? (<MySpinner/>): (<Text style={Styles.subject}>Chưa có bài học</Text>)}
            data={lessons}
            renderItem={({ item }) => 
                <List.Item key={`product${item.id}`}
                    title={item.subject}
                    description={item.created_date}
                    left={props => <TouchableOpacity onPress={() => nav.navigate('lesson-detail',{'lessonId': item.id})}><Image style={Styles.box} source={{ uri: item.image }} /></TouchableOpacity>}
                />}
            />
        </View>
    );
}

export default Lessons;