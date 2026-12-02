import { View, ScrollView } from '@tarojs/components';
import { Page, Empty, Loading, Divider, Cell, ArticleCard } from '@/components/ui';
import { useArticleList } from '@/hooks/useArticle';
import { mapsTo } from '@/utils/common';

export default function ArticleListPage() {
	const { list, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } = useArticleList({
		pageSize: 10,
	});

	return (
		<Page>
			<ScrollView
				scrollY
				className="h-screen bg-main-bg"
				onScrollToLower={() => hasNextPage && !isFetchingNextPage && fetchNextPage()}
				enhanced
				showScrollbar={false}
			>
				<View className="container-x py-4 space-y-3">
					{isLoading ? (
						<Loading />
					) : list.length === 0 ? (
						<Empty title="暂无社区资讯" />
					) : (
						<>
							{list.map((item) => (
								<Cell key={item.articleId}>
									<ArticleCard
										title={item.title}
										cover={item.imgPath}
										summary={item.summary}
										author={item.author}
										createAt={item.createTime}
										onClick={() => mapsTo(`/pages/article/detail/index?id=${item.articleId}`)}
									/>
								</Cell>
							))}

							{isFetchingNextPage && <Loading />}
							{!hasNextPage && <Divider>已加载全部资讯</Divider>}
						</>
					)}
				</View>
			</ScrollView>
		</Page>
	);
}
