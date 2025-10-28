'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import ContentWrapper from '@/components/ContentWrapper';
import ImageUpload from '@/components/ImageUpload';
import { landingAPI } from '@/lib/api';
import { Plus, X, Eye, ArrowLeft, Save } from 'lucide-react';

interface SectionTemplate {
    _id: string;
    type: string;
    code: string;
    name: string;
    previewImage: string;
    fields: Array<{
        title: string;
        type: 'text' | 'image' | 'textarea';
        defaultValue: string;
        order: number;
        _id: string;
    }>;
}

interface SelectedSection {
    templateId: string;
    sectionId?: string; // ID của LandingPageSection
    template: SectionTemplate;
    order: number;
    data: Record<string, string>;
}

interface LandingPageData {
    _id: string;
    name: string;
    slug: string;
    sections: Array<{
        section: {
            _id: string;
            type: string;
            title: string;
            templateCode: string;
            sourceType: string;
            order: number;
            data: Array<{
                title: string;
                type: string;
                value: string;
                order: number;
                _id: string;
            }>;
        };
        order: number;
        _id: string;
    }>;
}

const SECTION_TYPES = [
    'hero',
    'project',
    'about',
    'services',
    'news',
    'contact',
];

export default function EditLandingPage() {
    const params = useParams();
    const router = useRouter();
    const landingPageId = params.id as string;

    const [landingPageName, setLandingPageName] = useState('');
    const [landingPageSlug, setLandingPageSlug] = useState('');
    const [sectionTemplates, setSectionTemplates] = useState<SectionTemplate[]>([]);
    const [selectedSections, setSelectedSections] = useState<SelectedSection[]>([]);
    const [showTemplateSelector, setShowTemplateSelector] = useState(false);
    const [selectedSectionType, setSelectedSectionType] = useState<string>('');
    const [loading, setLoading] = useState(false);
    const [templatesLoading, setTemplatesLoading] = useState(false);
    const [pageLoading, setPageLoading] = useState(true);

    // Fetch landing page data with sections
    useEffect(() => {
        const fetchLandingPageWithSections = async () => {
            try {
                setPageLoading(true);
                // Sử dụng API method detailLandingPageWithSections
                const response = await landingAPI.detailLandingPageWithSections(landingPageId);

                if (response.success && response.data) {
                    const landingPage = response.data.data;
                    setLandingPageName(landingPage.name);
                    setLandingPageSlug(landingPage.slug);
                    // Convert API sections to SelectedSection format và load template details
                    const convertedSections: SelectedSection[] = await Promise.all(
                        landingPage.sections.map(async (apiSection: any) => {
                            // Load template details từ templateCode
                            let template: SectionTemplate = {
                                _id: apiSection.section._id,
                                type: apiSection.section.type,
                                code: apiSection.section.templateCode,
                                name: apiSection.section.title,
                                previewImage: '',
                                fields: apiSection.section.data.map((dataItem: any) => ({
                                    title: dataItem.title,
                                    type: dataItem.type as 'text' | 'image' | 'textarea',
                                    defaultValue: dataItem.value,
                                    order: dataItem.order,
                                    _id: dataItem._id
                                }))
                            };

                            // Load template details để lấy preview image và thông tin đầy đủ
                            try {
                                const templateResponse = await landingAPI.getSectionTemplatesByCode(apiSection.section.templateCode);
                                console.log('Template response:', templateResponse);
                                if (templateResponse.success) {
                                    const templateDetail = (templateResponse.data as any).data;
                                    console.log('templateDetail response:', templateDetail);
                                    template = {
                                        ...template,
                                        previewImage: templateDetail.previewImage || '',
                                        fields: templateDetail.fields?.map((field: any) => ({
                                            title: field.title,
                                            type: field.type as 'text' | 'image' | 'textarea',
                                            defaultValue: field.defaultValue || '',
                                            order: field.order,
                                            _id: field._id || `field-${field.order}`
                                        })) || template.fields
                                    };
                                }
                            } catch (error) {
                                console.error('Error loading template details:', error);
                            }

                            // Create data object from section data
                            const data: Record<string, string> = {};
                            apiSection.section.data.forEach((dataItem: any) => {
                                data[dataItem.title] = dataItem.value;
                            });

                            return {
                                templateId: apiSection.section._id, // Giữ nguyên section ID
                                sectionId: apiSection._id, // ID của LandingPageSection
                                template,
                                order: apiSection.order,
                                data
                            };
                        })
                    );

                    setSelectedSections(convertedSections);
                }
            } catch (error) {
                console.error('Error fetching landing page with sections:', error);
                alert('Có lỗi khi tải dữ liệu landing page');
            } finally {
                setPageLoading(false);
            }
        };

        if (landingPageId) {
            fetchLandingPageWithSections();
        }
    }, [landingPageId]);

    // Fetch section templates
    useEffect(() => {
        const fetchSectionTemplates = async () => {
            try {
                setTemplatesLoading(true);
                const response = await landingAPI.getSectionTemplates(1, 50);
                if (response.success && response.data) {
                    console.log("response", response)
                    setSectionTemplates((response.data as any).data);
                }
            } catch (error) {
                console.error('Error fetching section templates:', error);
            } finally {
                setTemplatesLoading(false);
            }
        };

        fetchSectionTemplates();
    }, []);

    const handleSelectTemplate = async (sectionIndex: number, sectionType: string) => {
        setSelectedSectionType(`${sectionType}-${sectionIndex}`);
        setShowTemplateSelector(true);

        // Load templates by type
        try {
            setTemplatesLoading(true);
            const response = await landingAPI.getSectionTemplatesByType(sectionType);
            if (response.success && response.data) {
                console.log("response 2", response)
                setSectionTemplates((response.data as any).data);
            } else {
                setSectionTemplates([]);
            }
        } catch (error) {
            console.error('Error fetching templates by type:', error);
            setSectionTemplates([]);
        } finally {
            setTemplatesLoading(false);
        }
    };

    const handleAddSection = (template: SectionTemplate) => {
        const [sectionType, indexStr] = selectedSectionType.split('-');
        const sectionIndex = parseInt(indexStr);
        const currentSection = selectedSections[sectionIndex];

        const newSection: SelectedSection = {
            templateId: template._id, // Template ID mới
            sectionId: currentSection?.sectionId, // Giữ nguyên section ID
            template,
            order: sectionIndex,
            data: template.fields.reduce((acc, field) => {
                // Giữ lại data cũ nếu field name trùng, nếu không thì dùng defaultValue
                acc[field.title] = currentSection?.data[field.title] || field.defaultValue;
                return acc;
            }, {} as Record<string, string>)
        };

        const updatedSections = [...selectedSections];
        updatedSections[sectionIndex] = newSection;
        setSelectedSections(updatedSections);
        setShowTemplateSelector(false);
        setSelectedSectionType('');
    };

    const handleSectionDataChange = (sectionIndex: number, fieldTitle: string, value: string) => {
        const updatedSections = [...selectedSections];
        updatedSections[sectionIndex].data[fieldTitle] = value;
        setSelectedSections(updatedSections);
    };

    const handleSave = async () => {
        if (!landingPageName.trim() || !landingPageSlug.trim()) {
            alert('Vui lòng nhập tên và slug cho landing page');
            return;
        }

        try {
            setLoading(true);

            // Prepare sections data theo format API yêu cầu
            const sectionsData = selectedSections
                .filter(section => section.templateId)
                .map((section, index) => ({
                    _id: section.sectionId, // ID của LandingPageSection (nếu có)
                    section: {
                        // _id: section.templateId, // ID của template được chọn
                        type: section.template.type,
                        title: section.template.name,
                        templateCode: section.template.code,
                        sourceType: "local",
                        order: index + 1,
                        data: Object.entries(section.data).map(([title, value], dataIndex) => ({
                            title,
                            type: section.template.fields.find(f => f.title === title)?.type || 'text',
                            value: value || '',
                            order: dataIndex + 1,
                        }))
                    },
                    order: index
                }));

            const landingPageData = {
                name: landingPageName,
                slug: landingPageSlug,
                sections: sectionsData
            };

            const response = await landingAPI.updateLandingPageWithSections(landingPageId, landingPageData);

            if (response.success) {
                alert('Cập nhật landing page thành công!');
                router.push('/templates');
            } else {
                alert('Có lỗi xảy ra: ' + (response.message || 'Unknown error'));
            }
        } catch (error) {
            console.error('Error updating landing page:', error);
            alert('Có lỗi xảy ra khi cập nhật landing page');
        } finally {
            setLoading(false);
        }
    };

    if (pageLoading) {
        return (
            <ContentWrapper>
                <div className="flex justify-center items-center min-h-[400px]">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#C9A860]"></div>
                </div>
            </ContentWrapper>
        );
    }

    return (
        <ContentWrapper>
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => router.push('/templates')}
                            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5" />
                            Quay lại
                        </button>
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                                Chỉnh sửa Landing Page
                            </h1>
                            <p className="text-gray-600 dark:text-gray-400">
                                Cập nhật thông tin và sections của landing page
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={handleSave}
                        disabled={loading || !landingPageName.trim() || !landingPageSlug.trim()}
                        className="flex items-center gap-2 bg-[#C9A860] hover:bg-[#B8975A] disabled:bg-gray-400 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                    >
                        <Save className="w-5 h-5" />
                        {loading ? 'Đang lưu...' : 'Cập nhật Landing Page'}
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Panel - Landing Page Info */}
                    <div className="lg:col-span-1">
                        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 sticky top-4">
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                                Thông tin Landing Page
                            </h2>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Tên Landing Page
                                    </label>
                                    <input
                                        type="text"
                                        value={landingPageName}
                                        onChange={(e) => setLandingPageName(e.target.value)}
                                        placeholder="Nhập tên landing page..."
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#C9A860] focus:border-[#C9A860] dark:bg-gray-700 dark:text-white"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Slug (Domain)
                                    </label>
                                    <input
                                        type="text"
                                        value={landingPageSlug}
                                        onChange={(e) => setLandingPageSlug(e.target.value)}
                                        placeholder="namsonland.com"
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#C9A860] focus:border-[#C9A860] dark:bg-gray-700 dark:text-white"
                                    />
                                </div>

                                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                                    <div className="mb-2">
                                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Sections ({selectedSections.length})
                                        </span>
                                    </div>

                                    <div className="space-y-2">
                                        {selectedSections.map((section, index) => (
                                            <div key={index} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded-md">
                                                <div className="flex-1">
                                                    <div className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                                        {SECTION_TYPES[index]?.charAt(0).toUpperCase() + SECTION_TYPES[index]?.slice(1)}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        {section.templateId ? section.template.name : 'Chưa chọn template'}
                                                    </div>
                                                </div>
                                                <button
                                                    onClick={() => handleSelectTemplate(index, SECTION_TYPES[index])}
                                                    className="text-[#C9A860] hover:text-[#B8975A] transition-colors text-sm"
                                                >
                                                    Đổi
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Panel - Section Configuration */}
                    <div className="lg:col-span-2 flex flex-col h-[calc(100vh-200px)]">
                        <div className="flex-1 overflow-y-auto pr-2 space-y-6">
                            {selectedSections.map((section, sectionIndex) => (
                                <div key={sectionIndex} className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
                                    <div className="p-6">
                                        <div className="flex items-start gap-6">
                                            {/* Section Form */}
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between mb-4">
                                                    <div>
                                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                                            {section.template.name}
                                                        </h3>
                                                        <span className="text-sm text-gray-500 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded mt-1 inline-block">
                                                            {section.template.code}
                                                        </span>
                                                    </div>
                                                    <button
                                                        onClick={() => handleSelectTemplate(sectionIndex, SECTION_TYPES[sectionIndex])}
                                                        className="flex items-center gap-2 px-3 py-2 text-sm bg-[#C9A860] hover:bg-[#B8975A] text-white rounded-lg transition-colors"
                                                    >
                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                                        </svg>
                                                        Đổi mẫu
                                                    </button>
                                                </div>

                                                <div className="space-y-4">
                                                    {section.template.fields
                                                        .sort((a, b) => a.order - b.order)
                                                        .map((field) => (
                                                            <div key={field.order}>
                                                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 font-sans">
                                                                    {field.title.toUpperCase()}
                                                                </label>
                                                                {field.type === 'textarea' ? (
                                                                    <textarea
                                                                        value={section.data[field.title] || ''}
                                                                        onChange={(e) => handleSectionDataChange(sectionIndex, field.title, e.target.value)}
                                                                        placeholder={`Nhập ${field.title}...`}
                                                                        rows={4}
                                                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#C9A860] focus:border-[#C9A860] dark:bg-gray-700 dark:text-white font-sans resize-vertical"
                                                                    />
                                                                ) : field.type === 'image' ? (
                                                                    <ImageUpload
                                                                        value={section.data[field.title] || ''}
                                                                        onChange={(url) => handleSectionDataChange(sectionIndex, field.title, url)}
                                                                        placeholder={`URL hình ảnh cho ${field.title}...`}
                                                                    />
                                                                ) : (
                                                                    <input
                                                                        type="text"
                                                                        value={section.data[field.title] || ''}
                                                                        onChange={(e) => handleSectionDataChange(sectionIndex, field.title, e.target.value)}
                                                                        placeholder={`Nhập ${field.title}...`}
                                                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#C9A860] focus:border-[#C9A860] dark:bg-gray-700 dark:text-white font-sans"
                                                                    />
                                                                )}
                                                            </div>
                                                        ))}
                                                </div>
                                            </div>

                                            {/* Preview Image */}
                                            {section.template.previewImage && (
                                                <div className="w-64 flex-shrink-0">
                                                    <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                        Preview
                                                    </div>
                                                    <img
                                                        src={section.template.previewImage}
                                                        alt={section.template.name}
                                                        className="w-full h-48 object-cover rounded-lg border border-gray-200 dark:border-gray-700"
                                                    />
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Section Template Selector Modal */}
                    {showTemplateSelector && (
                        <div className="fixed inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
                            <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 max-w-6xl w-full max-h-[90vh] overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
                                <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-gradient-to-r from-[#C9A860]/5 to-[#E5D4A6]/5">
                                    <div>
                                        <h2 className="text-xl font-bold text-gray-900 mb-1">
                                            🎨 Chọn Template cho {selectedSectionType?.split('-')[0]?.charAt(0).toUpperCase() + selectedSectionType?.split('-')[0]?.slice(1)}
                                        </h2>
                                        <p className="text-sm text-gray-600">
                                            Chọn template cho section {selectedSectionType?.split('-')[0]}
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => setShowTemplateSelector(false)}
                                        className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-all duration-200 hover:scale-105"
                                    >
                                        <X className="w-5 h-5 text-gray-600" />
                                    </button>
                                </div>

                                <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
                                    {templatesLoading ? (
                                        <div className="flex justify-center items-center py-12">
                                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#C9A860]"></div>
                                        </div>
                                    ) : (
                                        <>
                                            {sectionTemplates.length === 0 ? (
                                                <div className="text-center py-16">
                                                    <div className="text-8xl mb-4">🎨</div>
                                                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                                                        Chưa có template nào
                                                    </h3>
                                                    <p className="text-gray-600 mb-6">
                                                        Không tìm thấy template cho loại section này
                                                    </p>
                                                    <button
                                                        onClick={() => setShowTemplateSelector(false)}
                                                        className="px-6 py-2 bg-[#C9A860] hover:bg-[#B8975A] text-white rounded-lg font-medium transition-colors"
                                                    >
                                                        Đóng
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                                    {sectionTemplates.map((template) => (
                                                        <div
                                                            key={template._id}
                                                            className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl hover:border-[#C9A860]/50 transition-all duration-300 cursor-pointer hover:-translate-y-1"
                                                            onClick={() => handleAddSection(template)}
                                                        >
                                                            <div className="relative">
                                                                {template.previewImage ? (
                                                                    <img
                                                                        src={template.previewImage}
                                                                        alt={template.name}
                                                                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                                                                    />
                                                                ) : (
                                                                    <div className="w-full h-48 bg-gradient-to-br from-[#C9A860]/20 to-[#E5D4A6]/20 flex items-center justify-center">
                                                                        <div className="text-6xl opacity-30">📄</div>
                                                                    </div>
                                                                )}
                                                                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                                                                    <span className="text-xs font-medium text-[#C9A860]">
                                                                        {template.fields.length} fields
                                                                    </span>
                                                                </div>
                                                            </div>
                                                            <div className="p-4">
                                                                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-[#C9A860] transition-colors">
                                                                    {template.name}
                                                                </h3>
                                                                <div className="flex items-center justify-between">
                                                                    <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-md font-mono">
                                                                        {template.code}
                                                                    </span>
                                                                    <div className="flex items-center gap-1 text-[#C9A860] opacity-0 group-hover:opacity-100 transition-opacity">
                                                                        <span className="text-sm font-medium">Chọn</span>
                                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                                        </svg>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </ContentWrapper>
    );
}
