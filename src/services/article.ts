import { http } from '@/utils/http';
import { ArticleDetail, ArticleItem } from '@/types/article';
import { PageRes } from '@/types/common';

/** 文章列表查询入参 */
export interface ArticleQueryParams {
	pageNum?: number;
	pageSize?: number;
	isRecommend?: boolean;
}

/**
 * 获取社区资讯列表
 */
export const getArticleListAPI = (params: ArticleQueryParams) =>
	http.get<PageRes<ArticleItem>>('/volunteer/article/web/list', params);

/**
 * 获取社区资讯详情
 */
export const getArticleDetailAPI = (articleId: number | string) =>
	http.get<ArticleDetail>(`/volunteer/article/web/${articleId}`);
