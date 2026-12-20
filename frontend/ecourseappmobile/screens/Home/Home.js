import { FlatList, Image, Text, View } from "react-native";
import Styles from "../../styles/Styles";
import { useEffect, useState } from "react";
import Apis, { endpoints } from "../../config/Apis";
import { Chip, List } from "react-native-paper";
import MySpinner from "../../components/MySpinner";


const Home = () => {
    const [cates, setCates] = useState([]);
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(false);

    const loadCates = async () => {
        try {
            setLoading(true);
            const res = await Apis.get(endpoints['categories']);
            setCates(res.data);
        }
        catch (e) {
            console.error(e);
        }
        finally {
            setLoading(false);
        }

    }
    const loadCourses = async () => {
        try {
            setLoading(true);
            const res = await Apis.get(endpoints['courses']);
            setCourses(res.data.results);
        }
        catch (e) {
            console.error(e);
        }
        finally {
            setLoading(false);
        }
    }
    useEffect(() => {
        loadCates();
        loadCourses();
    }, [])

    return (
        <View style={Styles.container}>
            <Text style={Styles.subject}>Danh mục:</Text>
            <View style={Styles.row}>
                {cates.map(c => <Chip style={Styles.margin5} key={c.id}>{c.name}</Chip>)}
            </View>

            <Text style={Styles.subject}>Khóa học:</Text>
            <FlatList ListFooterComponent={loading && <MySpinner/>} style={Styles.row} data={courses}
                renderItem={({ item }) =>
                    <List.Item style={Styles.boxCourses} title={item.subject} description={item.created_at} left={props => <Image style={Styles.boxImage} source={{ uri: item.image }} />} />
                } />


        </View>

    );





}

export default Home;