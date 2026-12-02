import { useRouter } from '@tarojs/taro';
import { View, Text, Image, RichText, ScrollView } from '@tarojs/components';
import { Page, Loading, Empty } from '@/components/ui';
import { useArticleDetail } from '@/hooks/useArticle';

/** 格式化富文本内容，确保图片在小程序端自适应宽度 */
const formatRichText = (html?: string) => {
	if (!html) return '';
	return html.replace(/<img([^>]*)>/gi, (_, attrs: string) => {
		if (/style=/i.test(attrs)) {
			return `<img${attrs.replace(/style=(["'])(.*?)\1/i, 'style=$1max-width:100%;height:auto;display:block;$2$1')}>`;
		}
		return `<img style="max-width:100%;height:auto;display:block;"${attrs}>`;
	});
};

export default function ArticleDetailPage() {
	const router = useRouter();
	const id = router.params.id as string;

	const { data: article, isLoading } = useArticleDetail(id);

	if (isLoading) {
		return (
			<Page className="bg-white">
				<View className="py-16">
					<Loading />
				</View>
			</Page>
		);
	}

	if (!article) {
		return (
			<Page className="bg-white">
				<View className="py-16">
					<Empty title="资讯不存在或已下架" />
				</View>
			</Page>
		);
	}

	return (
		<Page className="bg-white">
			<ScrollView scrollY className="h-screen">
				{article.imgPath && (
					<Image src={article.imgPath} mode="aspectFill" className="w-full h-52 object-cover bg-gray-100" />
				)}

				<View className="container-x py-5">
					{/* 文章标题 */}
					<Text className="text-xl font-bold text-text-title leading-snug block">{article.title}</Text>

					{/* 作者与发布时间 */}
					<View className="flex items-center justify-between text-xs text-text-muted mt-3 pb-4 border-b border-gray-100">
						<View className="flex items-center gap-1.5">
							<View className="icon-[ph--user-circle] size-4 text-gray-400" />
							<Text>{article.author || '社区发布'}</Text>
						</View>
						<Text>{article.createTime}</Text>
					</View>

					{/* 摘要 */}
					{article.summary && (
						<View className="mt-4 p-3 bg-gray-50 rounded-lg border-l-4 border-primary/60">
							<Text className="text-xs text-text-body leading-relaxed">{article.summary}</Text>
						</View>
					)}

					{/* 正文内容 */}
					<View className="mt-5 text-sm text-text-body leading-relaxed pb-8">
						<RichText nodes={formatRichText(article.content)} />
					</View>
				</View>
			</ScrollView>
		</Page>
	);
}
