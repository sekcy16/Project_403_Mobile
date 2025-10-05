import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import {
    SafeAreaProvider,
    SafeAreaView,
    useSafeAreaInsets,
} from 'react-native-safe-area-context';

// Helper functions for product descriptions and features
const getProductDescription = (category: string, title: string): string => {
    if (title.toLowerCase().includes('windows 11')) {
        return "Windows 11 Pro เป็นระบบปฏิบัติการสำหรับธุรกิจและผู้ใช้ขั้นสูง มีฟีเจอร์ทั้งหมดของ Home edition พร้อมความปลอดภัยเพิ่มเติม เครื่องมือจัดการ และความสามารถในการสร้างเสมือนเช่น BitLocker และ Hyper-V";
    } else if (category === 'Antivirus') {
        return "โซลูชันความปลอดภัยขั้นสูงที่ให้การป้องกันครอบคลุมต่อมัลแวร์ ไวรัส และภัยคุกคามทางไซเบอร์ด้วยการตรวจสอบแบบเรียลไทม์และการอัปเดตอัตโนมัติ";
    } else if (category === 'Creative Software') {
        return "ชุดซอฟต์แวร์สร้างสรรค์ระดับมืออาชีพที่มีเครื่องมือชั้นนำในอุตสาหกรรมสำหรับการออกแบบ การตัดต่อวิดีโอ การถ่ายภาพ และการสร้างเนื้อหาดิจิทัล";
    } else if (category === 'Office Software') {
        return "ชุดซอฟต์แวร์เพิ่มผลิตภาพที่สมบูรณ์ด้วยการประมวลผลคำ สเปรดชีต การนำเสนอ และเครื่องมือการทำงานร่วมกันสำหรับธุรกิจและการใช้งานส่วนบุคคล";
    } else if (category === 'Audio Software') {
        return "ซอฟต์แวร์เสียงระดับมืออาชีพที่ให้ความสามารถในการปรับแต่งเสียงขั้นสูงและการปรับปรุงเสียงสำหรับการเล่นเกมและการสร้างเนื้อหา";
    } else {
        return "โซลูชันซอฟต์แวร์ระดับมืออาชีพที่ออกแบบมาเพื่อเพิ่มผลิตภาพและให้ฟีเจอร์ขั้นสูงสำหรับผู้ใช้";
    }
};

const getProductFeatures = (category: string): string[] => {
    if (category === 'Software License') {
        return [
            "ฟีเจอร์ความปลอดภัยขั้นสูง",
            "เครื่องมือจัดการธุรกิจ", 
            "การสนับสนุนเสมือนจริง",
            "ความช่วยเหลือที่ขับเคลื่อนด้วย AI"
        ];
    } else if (category === 'Antivirus') {
        return [
            "การป้องกันแบบเรียลไทม์",
            "การตรวจจับมัลแวร์",
            "ความปลอดภัยไฟร์วอลล์",
            "การอัปเดตอัตโนมัติ"
        ];
    } else if (category === 'Creative Software') {
        return [
            "เครื่องมือออกแบบระดับมืออาชีพ",
            "ชุดตัดต่อวิดีโอ",
            "พื้นที่เก็บข้อมูลบนคลาวด์",
            "เทมเพลตสร้างสรรค์"
        ];
    } else if (category === 'Office Software') {
        return [
            "การประมวลผลคำ",
            "เครื่องมือสเปรดชีต",
            "ชุดการนำเสนอ",
            "การรวมระบบคลาวด์"
        ];
    } else if (category === 'Audio Software') {
        return [
            "การปรับแต่งเสียง",
            "เอฟเฟกต์แบบเรียลไทม์",
            "การกำจัดเสียงรบกวนพื้นหลัง",
            "เสียงที่ตั้งไว้ล่วงหน้าหลายแบบ"
        ];
    } else {
        return [
            "ฟีเจอร์ระดับมืออาชีพ",
            "อินเทอร์เฟซที่ใช้งานง่าย",
            "การอัปเดตเป็นประจำ",
            "การสนับสนุนลูกค้า"
        ];
    }
};

function MainScreen() {
    const insets = useSafeAreaInsets();
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];
    const router = useRouter();
    const params = useLocalSearchParams();

    // Use parameters from navigation or default values
    const productData = {
        id: (params.productId as string) || "1",
        title: (params.title as string) || "Windows 11 Pro",
        image: (params.image as string) || "https://cdn.builder.io/api/v1/image/assets%2F6bd562c790ff467292987e3133ef2616%2Fc517a615d62f4fb696d03dbbcbeed2d6",
        price: params.price ? parseInt(params.price as string) : 6900,
        category: (params.category as string) || "Software License"
    };

    const handleBack = () => {
        router.push('/(tabs)/Apps');
    };

    const handleFavorite = () => {
        console.log('Favorite pressed');
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top', 'left', 'right']}>
            {/* Fixed Header */}
            <View style={[styles.fixedHeader, { backgroundColor: colors.surface }]}>
                <TouchableOpacity onPress={handleBack} style={styles.iconBtn}>
                    <Ionicons name="chevron-back" size={24} color={colors.primary} />
                </TouchableOpacity>
                
                <View style={styles.headerTitleContainer}>
                    <Text style={[styles.headerTitle, { color: colors.text }]}>รายละเอียดสินค้า</Text>
                </View>
                
                <TouchableOpacity onPress={handleFavorite} style={styles.iconBtn}>
                    <Ionicons name="heart-outline" size={22} color={colors.primary} />
                </TouchableOpacity>
            </View>

            <ScrollView
                contentContainerStyle={[
                    styles.scroll,
                    { paddingBottom: 100 + insets.bottom },
                ]}
                showsVerticalScrollIndicator={false}
            >
                {/* 🔹 Product Content (without header) */}
                <View style={[styles.headerBG, { backgroundColor: colors.surface }]}>
                    {/* 🔹 Row: รูปซ้าย + ข้อความขวา */}
                    <View style={styles.headerContent}>
                        <View style={styles.productImageContainer}>
                            <Image
                                source={{
                                    uri: productData.image,
                                }}
                                style={styles.productImage}
                            />
                        </View>

                        <View style={styles.headerInfo}>
                            <Text style={[styles.title, { color: colors.text }]} numberOfLines={3}>{productData.title}</Text>
                            <View style={styles.ratingContainer}>
                                <View style={styles.starsContainer}>
                                    <Ionicons name="star" size={16} color={colors.warning} />
                                    <Ionicons name="star" size={16} color={colors.warning} />
                                    <Ionicons name="star" size={16} color={colors.warning} />
                                    <Ionicons name="star" size={16} color={colors.warning} />
                                    <Ionicons name="star" size={16} color={colors.warning} />
                                </View>
                                <Text style={[styles.ratingText, { color: colors.placeholder }]}>(4.8)</Text>
                            </View>
                            <Text style={[styles.category, { color: colors.secondary }]}>{productData.category}</Text>
                            <View style={styles.availabilityContainer}>
                                <Ionicons name="checkmark-circle" size={16} color={colors.success} />
                                <Text style={[styles.availability, { color: colors.success }]}>มีสินค้า</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Price Section */}
                <View style={[styles.card, { backgroundColor: colors.surface }]}>
                    <View style={styles.rowBetween}>
                        <View style={styles.row}>
                            <View style={styles.smallImageContainer}>
                                <Image
                                    source={{
                                        uri: productData.image,
                                    }}
                                    style={styles.smallImage}
                                />
                            </View>
                            <View style={{ flex: 1 }}> {/* เพิ่ม wrapper เพื่อให้ข้อความไม่เลยกล่อง */}
                                <Text style={[styles.subtitle, { color: colors.text }]} numberOfLines={2}>{productData.title}</Text>
                                <Text style={[styles.productCode, { color: colors.placeholder }]}>รหัสสินค้า: {productData.id.toUpperCase()}</Text>
                            </View>
                        </View>
                        <Text style={[styles.qty, { color: colors.placeholder }]}>×1</Text>
                    </View>

                    <View style={styles.divider}></View>

                    <View style={styles.rowBetween}>
                        <Text style={[styles.label, { color: colors.text }]}>ยอดรวมย่อย</Text>
                        <Text style={[styles.priceRegular, { color: colors.text }]}>฿{productData.price.toLocaleString()}.00</Text>
                    </View>
                    
                    <View style={styles.rowBetween}>
                        <Text style={[styles.discountLabel, { color: colors.success }]}>ส่วนลด (7%)</Text>
                        <Text style={[styles.discountValue, { color: colors.success }]}>-฿{Math.round(productData.price * 0.07).toLocaleString()}.00</Text>
                    </View>

                    <View style={[styles.rowBetween, styles.totalRow]}>
                        <Text style={[styles.totalLabel, { color: colors.text }]}>ยอดรวมทั้งสิ้น</Text>
                        <Text style={[styles.price, { color: colors.primary }]}>฿{Math.round(productData.price * 0.93).toLocaleString()}.00</Text>
                    </View>

                    <View style={styles.creditsInfo}>
                        <View style={styles.creditsRow}>
                            <Text style={[styles.creditsLabel, { color: colors.placeholder }]}>เครดิตที่มี:</Text>
                            <Text style={[styles.creditsValue, { color: colors.secondary }]}>500</Text>
                        </View>
                        <Text style={[styles.vatInfo, { color: colors.placeholder }]}>รวมภาษีมูลค่าเพิ่ม: 7%</Text>
                    </View>
                </View>

                {/* Coupon Section */}
                <View style={[styles.card, { backgroundColor: colors.surface }]}>
                    <View style={styles.sectionHeader}>
                        <View style={styles.sectionTitleContainer}>
                            <Ionicons name="ticket-outline" size={20} color={colors.text} />
                            <Text style={[styles.sectionTitle, { color: colors.text }]}>รหัสคูปอง</Text>
                        </View>
                    </View>
                    <View style={[styles.couponInput, { borderColor: colors.border }]}>
                        <Text style={[styles.couponPlaceholder, { color: colors.placeholder }]}>ใส่รหัสคูปอง</Text>
                        <TouchableOpacity style={[styles.applyButton, { backgroundColor: colors.primary }]}>
                            <Text style={styles.applyButtonText}>ใช้งาน</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* About Section */}
                <View style={[styles.card, { backgroundColor: colors.surface }]}>
                    <View style={styles.sectionHeader}>
                        <View style={styles.sectionTitleContainer}>
                            <Ionicons name="document-text-outline" size={20} color={colors.text} />
                            <Text style={[styles.sectionTitle, { color: colors.text }]}>เกี่ยวกับ {productData.title}</Text>
                        </View>
                    </View>
                    <Text style={[styles.aboutText, { color: colors.placeholder }]}>
                        {getProductDescription(productData.category, productData.title)}
                    </Text>
                    
                    <View style={styles.featuresList}>
                        {getProductFeatures(productData.category).map((feature, index) => (
                            <View key={index} style={styles.featureItem}>
                                <Ionicons name="checkmark" size={16} color={colors.success} />
                                <Text style={[styles.featureText, { color: colors.placeholder }]}>{feature}</Text>
                            </View>
                        ))}
                    </View>
                </View>
            </ScrollView>

            {/* Bottom Bar */}
            <View style={[styles.bottomBar, { backgroundColor: colors.background, borderColor: colors.border }]}>
                <TouchableOpacity style={[styles.cartBtn, { backgroundColor: colors.surface }]}>
                    <Ionicons name="bag-outline" size={24} color={colors.text} />
                    <View style={styles.cartBadge}>
                        <Text style={styles.cartBadgeText}>1</Text>
                    </View>
                </TouchableOpacity>
                
                <View style={styles.actionButtons}>
                    <TouchableOpacity style={[styles.addBtn, { backgroundColor: colors.warning }]}>
                        <Text style={styles.btnText}>เพิ่มลงตะกร้า</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.buyBtn, { backgroundColor: colors.primary }]}>
                        <Text style={styles.btnText}>ซื้อเลย</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}

export default function AppsScreen() {
    return (
        <SafeAreaProvider>
            <MainScreen />
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    scroll: { 
        paddingBottom: 100,
        paddingTop: 80, // เพิ่ม padding top เพื่อไม่ให้เนื้อหาทับ fixed header
    },

    // 🔹 Fixed Header
    fixedHeader: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        paddingHorizontal: 16,
        paddingVertical: 12,
        paddingTop: 50, // เพิ่ม space สำหรับ status bar
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 8,
    },
    headerTitleContainer: {
        flex: 1,
        alignItems: 'center',
    },

    // 🔹 BG Header
    headerBG: {
        paddingBottom: 20,
        paddingTop: 0, // ลด padding top เพราะ header แยกออกไปแล้ว
    },
    header: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "#FFFFFF",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 3,
    },
    headerTitle: { 
        color: "#2C3E50", 
        fontSize: 18, 
        fontWeight: "700",
        letterSpacing: 0.5,
    },
    headerBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        marginBottom: 16,
    },
    iconBtn: {
        width: 42, 
        height: 38, 
        alignItems: "center", 
        justifyContent: "center", 
        borderRadius: 12,
        backgroundColor: "#F8F9FA",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },

    // 🔹 Row: รูปซ้าย + ข้อความขวา
    headerContent: {
        paddingTop: 20, // เพิ่ม padding แต่ลดลงจากเดิม
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
    },
    productImageContainer: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
        borderRadius: 16,
        marginRight: 16,
    },
    productImage: {
        width: 120,
        height: 100,
        borderRadius: 16,
    },
    headerInfo: { 
        flex: 1,
        paddingRight: 8, // เพิ่ม padding เพื่อไม่ให้ข้อความชิดขอบ
    },
    title: { 
        fontSize: 18, // ลดขนาดฟอนต์
        fontWeight: 'bold', 
        marginBottom: 8,
        lineHeight: 22, // เพิ่ม line height
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    starsContainer: {
        flexDirection: 'row',
        marginRight: 8,
    },
    rating: {
        fontSize: 16,
        marginRight: 8,
    },
    ratingText: {
        fontSize: 14,
        fontWeight: '500',
    },
    category: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 4,
    },
    availabilityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    availability: {
        fontSize: 14,
        fontWeight: '600',
        marginLeft: 4,
    },
    detail: { fontSize: 14, marginTop: 4 },

    // Card Content
    card: {
        padding: 20,
        marginHorizontal: 16,
        marginTop: 16,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    row: { 
        flexDirection: 'row', 
        alignItems: 'flex-start', // เปลี่ยนจาก center เป็น flex-start
        marginBottom: 12 
    },
    smallImageContainer: {
        marginRight: 12,
        borderRadius: 8,
        overflow: 'hidden',
    },
    smallImage: { width: 60, height: 50, borderRadius: 8 },
    productCode: { fontSize: 12, marginTop: 2 },
    subtitle: { 
        fontSize: 14, // ลดขนาดฟอนต์
        fontWeight: '600',
        lineHeight: 18, // เพิ่ม line height
        flexShrink: 1, // ให้ข้อความสามารถหดได้
    },
    subtitle2: { fontSize: 13, fontWeight: '600' },
    price: { fontSize: 24, fontWeight: 'bold', marginTop: 8 },
    priceRegular: { fontSize: 16, fontWeight: '500' },
    discountLabel: { fontSize: 14, fontWeight: '500' },
    discountValue: { fontSize: 14, fontWeight: '600' },
    divider: {
        height: 1,
        backgroundColor: '#333',
        marginVertical: 12,
        opacity: 0.3,
    },
    totalRow: {
        marginTop: 8,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#333',
    },
    totalLabel: { fontSize: 18, fontWeight: 'bold' },
    creditsInfo: {
        marginTop: 16,
        padding: 12,
        backgroundColor: 'rgba(79, 195, 247, 0.1)',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: 'rgba(79, 195, 247, 0.3)',
    },
    creditsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    creditsLabel: { fontSize: 14, fontWeight: '500' },
    creditsValue: { fontSize: 16, fontWeight: 'bold' },
    vatInfo: { fontSize: 12, textAlign: 'center' },
    rowBetween: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    qty: { fontSize: 14, fontWeight: '500' },
    label: { fontSize: 16, fontWeight: '600' },

    // Section Styles
    sectionHeader: {
        marginBottom: 16,
    },
    sectionTitleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginLeft: 8,
    },
    
    // Coupon Styles
    couponInput: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 12,
        padding: 12,
        justifyContent: 'space-between',
    },
    couponPlaceholder: {
        fontSize: 16,
        flex: 1,
    },
    applyButton: {
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 8,
    },
    applyButtonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 14,
    },

    // About & Features Styles
    aboutText: {
        fontSize: 14,
        lineHeight: 20,
        marginBottom: 16,
    },
    featuresList: {
        gap: 8,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    featureIcon: {
        marginRight: 12,
    },
    featureText: {
        fontSize: 14,
        flex: 1,
        marginLeft: 12,
    },

    // Bottom Bar
    bottomBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        borderTopWidth: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 8,
    },
    cartBtn: {
        padding: 12,
        borderRadius: 12,
        position: 'relative',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    cartBadge: {
        position: 'absolute',
        top: -4,
        right: -4,
        backgroundColor: '#FF5722',
        borderRadius: 10,
        minWidth: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cartBadgeText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: 'bold',
    },
    actionButtons: {
        flexDirection: 'row',
        flex: 1,
        marginLeft: 16,
        gap: 12,
    },
    addBtn: {
        flex: 1,
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 4,
    },
    buyBtn: {
        flex: 1,
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 4,
    },
    btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});