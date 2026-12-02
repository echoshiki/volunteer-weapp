/** 文章列表项 */
export interface ArticleItem {
	articleId: number;
	title: string;
	imgPath: string;
	content?: string;
	author: string;
	createTime: string;
	summary?: string;
}

/** 文章详情 */
export interface ArticleDetail extends ArticleItem {
	content: string;
}
