import { FlatList, Image, StatusBar, Text, TouchableOpacity, View } from "react-native";
import Styles from "../../styles/Styles";
import { useEffect, useState } from "react";
import { Chip, List, Searchbar } from "react-native-paper";
import MySpinner from "../../components/MySpinner";
import Apis, { endpoints } from "../../config/Apis";
import { useNavigation } from "@react-navigation/native";

const Home = () => {
    const [categories, setCategories] = useState([]);
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(false);
    const [q, setQ] = useState();
    const [cateId, setCateId] = useState();
    const [page, setPage] = useState(1);
    const nav = useNavigation();
    const loadCategories = async () => {
        let res = await Apis.get(endpoints['categories']);
        setCategories(res.data);
    };

    const loadCourses = async () => {
        try {
            setLoading(true);

            let url = `${endpoints['courses']}?page=${page}`;
            if (q) {
                url = `${url}&q=${q}`;
            }
            if (cateId) {
                url = `${url}&category_id=${cateId}`;
            }

            let res = await Apis.get(url);
            if (res.data.next === null) {
                setPage(0);
            }
            if (page === 1)
                setCourses(res.data.results);
            else if (page > 1)
                setCourses([...courses, ...res.data.results]);
        } catch (ex) {
            console.error(ex);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadCategories();
    }, []);
    // debounce
    useEffect(() => {
        let timer = setTimeout(() => {
            if (page > 0)
                loadCourses();
        }, 500);

        return () => clearTimeout(timer);
    }, [q, cateId, page]);

    useEffect(() => {
        setPage(1);
    }, [q, cateId]);

    const loadMore = () => {
        if (page > 0 && !loading)
            setPage(page + 1);
    }

    return (
        <View style={Styles.container}>

            <View style={Styles.row}>
                <TouchableOpacity onPress={() => setCateId(null)}>
                    <Chip style={Styles.margin}>Tất cả</Chip>
                </TouchableOpacity>

                {categories.map(c => <TouchableOpacity key={`cate${c.id}`} onPress={() => setCateId(c.id)}>
                    <Chip style={Styles.margin}>{c.name}</Chip>
                </TouchableOpacity>)}
            </View>

            <Searchbar placeholder="Tìm khóa học..." value={q} onChangeText={setQ} />

            <FlatList style={Styles.padding} ListFooterComponent={loading && <MySpinner />}
                onEndReached={loadMore}
                data={courses} 
                renderItem={({ item }) => 
                <List.Item key={`product${item.id}`}
                    title={item.subject}
                    description={item.created_date}
                    left={props => <TouchableOpacity onPress={() => nav.navigate('lesson',{'courseId': item.id})}><Image style={Styles.box} source={{ uri: item.image }} /></TouchableOpacity>}
                />}
            />
        </View>

    );
}

export default Home;