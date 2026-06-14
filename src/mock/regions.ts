import type { Province, City } from '@/types';

export const provinces: Province[] = [
  { id: '11', name: '北京市', code: 'BJ', region: 'north' },
  { id: '12', name: '天津市', code: 'TJ', region: 'north' },
  { id: '13', name: '河北省', code: 'HE', region: 'north' },
  { id: '14', name: '山西省', code: 'SX', region: 'north' },
  { id: '15', name: '内蒙古自治区', code: 'NM', region: 'north' },
  { id: '21', name: '辽宁省', code: 'LN', region: 'north' },
  { id: '22', name: '吉林省', code: 'JL', region: 'north' },
  { id: '23', name: '黑龙江省', code: 'HL', region: 'north' },
  { id: '31', name: '上海市', code: 'SH', region: 'east' },
  { id: '32', name: '江苏省', code: 'JS', region: 'east' },
  { id: '33', name: '浙江省', code: 'ZJ', region: 'east' },
  { id: '34', name: '安徽省', code: 'AH', region: 'east' },
  { id: '35', name: '福建省', code: 'FJ', region: 'east' },
  { id: '36', name: '江西省', code: 'JX', region: 'central' },
  { id: '37', name: '山东省', code: 'SD', region: 'east' },
  { id: '41', name: '河南省', code: 'HA', region: 'central' },
  { id: '42', name: '湖北省', code: 'HB', region: 'central' },
  { id: '43', name: '湖南省', code: 'HN', region: 'central' },
  { id: '44', name: '广东省', code: 'GD', region: 'south' },
  { id: '45', name: '广西壮族自治区', code: 'GX', region: 'south' },
  { id: '46', name: '海南省', code: 'HI', region: 'south' },
  { id: '50', name: '重庆市', code: 'CQ', region: 'west' },
  { id: '51', name: '四川省', code: 'SC', region: 'west' },
  { id: '52', name: '贵州省', code: 'GZ', region: 'west' },
  { id: '53', name: '云南省', code: 'YN', region: 'west' },
  { id: '54', name: '西藏自治区', code: 'XZ', region: 'west' },
  { id: '61', name: '陕西省', code: 'SN', region: 'west' },
  { id: '62', name: '甘肃省', code: 'GS', region: 'west' },
  { id: '63', name: '青海省', code: 'QH', region: 'west' },
  { id: '64', name: '宁夏回族自治区', code: 'NX', region: 'west' },
  { id: '65', name: '新疆维吾尔自治区', code: 'XJ', region: 'west' },
];

export const cities: Record<string, City[]> = {
  '11': [
    { id: '1101', name: '东城区', provinceId: '11' },
    { id: '1102', name: '西城区', provinceId: '11' },
    { id: '1105', name: '朝阳区', provinceId: '11' },
    { id: '1106', name: '丰台区', provinceId: '11' },
    { id: '1107', name: '石景山区', provinceId: '11' },
    { id: '1108', name: '海淀区', provinceId: '11' },
    { id: '1109', name: '门头沟区', provinceId: '11' },
    { id: '1111', name: '通州区', provinceId: '11' },
    { id: '1112', name: '顺义区', provinceId: '11' },
    { id: '1113', name: '昌平区', provinceId: '11' },
  ],
  '31': [
    { id: '3101', name: '黄浦区', provinceId: '31' },
    { id: '3104', name: '徐汇区', provinceId: '31' },
    { id: '3105', name: '长宁区', provinceId: '31' },
    { id: '3106', name: '静安区', provinceId: '31' },
    { id: '3107', name: '普陀区', provinceId: '31' },
    { id: '3109', name: '虹口区', provinceId: '31' },
    { id: '3110', name: '杨浦区', provinceId: '31' },
    { id: '3112', name: '闵行区', provinceId: '31' },
    { id: '3113', name: '宝山区', provinceId: '31' },
    { id: '3114', name: '嘉定区', provinceId: '31' },
  ],
  '44': [
    { id: '4401', name: '广州市', provinceId: '44' },
    { id: '4403', name: '深圳市', provinceId: '44' },
    { id: '4404', name: '珠海市', provinceId: '44' },
    { id: '4406', name: '佛山市', provinceId: '44' },
    { id: '4413', name: '惠州市', provinceId: '44' },
    { id: '4419', name: '东莞市', provinceId: '44' },
    { id: '4420', name: '中山市', provinceId: '44' },
    { id: '4408', name: '湛江市', provinceId: '44' },
  ],
  '32': [
    { id: '3201', name: '南京市', provinceId: '32' },
    { id: '3202', name: '无锡市', provinceId: '32' },
    { id: '3203', name: '徐州市', provinceId: '32' },
    { id: '3204', name: '常州市', provinceId: '32' },
    { id: '3205', name: '苏州市', provinceId: '32' },
    { id: '3206', name: '南通市', provinceId: '32' },
    { id: '3210', name: '扬州市', provinceId: '32' },
  ],
  '33': [
    { id: '3301', name: '杭州市', provinceId: '33' },
    { id: '3302', name: '宁波市', provinceId: '33' },
    { id: '3303', name: '温州市', provinceId: '33' },
    { id: '3304', name: '嘉兴市', provinceId: '33' },
    { id: '3306', name: '绍兴市', provinceId: '33' },
    { id: '3307', name: '金华市', provinceId: '33' },
  ],
  '37': [
    { id: '3701', name: '济南市', provinceId: '37' },
    { id: '3702', name: '青岛市', provinceId: '37' },
    { id: '3703', name: '淄博市', provinceId: '37' },
    { id: '3707', name: '潍坊市', provinceId: '37' },
    { id: '3708', name: '济宁市', provinceId: '37' },
    { id: '3713', name: '临沂市', provinceId: '37' },
  ],
};

export const defaultCities: City[] = [
  { id: '001', name: '市辖区A', provinceId: 'default' },
  { id: '002', name: '市辖区B', provinceId: 'default' },
  { id: '003', name: '市辖区C', provinceId: 'default' },
  { id: '004', name: '市辖区D', provinceId: 'default' },
  { id: '005', name: '市辖区E', provinceId: 'default' },
  { id: '006', name: '市辖区F', provinceId: 'default' },
  { id: '007', name: '市辖区G', provinceId: 'default' },
  { id: '008', name: '市辖区H', provinceId: 'default' },
];

export function getCitiesByProvince(provinceId: string): City[] {
  return cities[provinceId] || defaultCities;
}

export function getProvinceName(provinceId: string): string {
  const province = provinces.find((p) => p.id === provinceId);
  return province?.name || '未知';
}
