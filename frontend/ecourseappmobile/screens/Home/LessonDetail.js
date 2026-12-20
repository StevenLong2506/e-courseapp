import { FlatList, Image, ScrollView, Text, View } from "react-native";
import Styles from "../../styles/Styles";
import { useEffect, useState } from "react";
import Apis, { endpoints } from "../../config/Apis";
import MySpinner from "../../components/MySpinner";
import { Card, List } from "react-native-paper";
import RenderHTML from "@native-html/render";
import moment from "moment";
import "moment/locale/vi";

const LessonDetail = ({ route }) => {
    const lessonId = route.params?.lessonId;
    const [lesson, setLesson] = useState(null);
    const [loading, setLoading] = useState(false);
    const [comments, setComments] = useState([]);

    const loadLessonDetail = async () => {
        try {
            setLoading(true);
            const res = await Apis.get(endpoints['lessons-detail'](lessonId));
            console.info(res.data);
            setLesson(res.data);
        }
        catch (ex) {
            console.error(ex);
        }
        finally {
            setLoading(false);
        }
    }

    const loadComments = async () => {
        try {
            setLoading(true);
            const res = await Apis.get(endpoints['comments'](lessonId));
            console.info(res.data);
            setComments(res.data.results);
        }
        catch (ex) {
            console.error(ex);
        }
        finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadLessonDetail();
        loadComments();
    }, [lessonId])

    return (
        <ScrollView>
            {loading && <MySpinner />}
            {lesson &&
                <Card>
                    {/* <Card.Title title={lesson.subject} subtitle={`Ngày tạo: ${lesson.created_date}`} /> */}
                    <Card.Cover source={{ uri: lesson.image }} />
                    <Card.Content>
                        <Text style={Styles.subject} variant="titleLarge">{lesson.subject}</Text>
                        <RenderHTML
                            source={{
                                'html': lesson.content
                            }}
                        />
                    </Card.Content>
                </Card>}
            <View style={Styles.padding}>
                {comments.map(c => <List.Item key={c.id}
                    title={c.content}
                    description={moment(c.created_date).fromNow()}
                    left={() => <Image source={{ uri: c.user.avatar }} style={Styles.box} />}
                />)}
            </View>
        </ScrollView>
    );

}
export default LessonDetail;